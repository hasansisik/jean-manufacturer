"use client";

import { useEffect, useRef, type ReactNode } from "react";
import { EditorContent, useEditor, useEditorState, type Editor } from "@tiptap/react";
import StarterKit from "@tiptap/starter-kit";
import Image from "@tiptap/extension-image";
import TextAlign from "@tiptap/extension-text-align";
import { TableKit } from "@tiptap/extension-table";
import { CharacterCount, Placeholder } from "@tiptap/extensions";
import {
  AlignCenter,
  AlignLeft,
  AlignRight,
  Bold,
  Heading2,
  Heading3,
  Heading4,
  Code,
  ImagePlus,
  Italic,
  Link2,
  Link2Off,
  List,
  ListOrdered,
  Loader2,
  Minus,
  Pilcrow,
  Quote,
  Redo2,
  Sheet,
  Strikethrough,
  Underline as UnderlineIcon,
  Undo2,
} from "lucide-react";
import { cn } from "@/lib/utils";

type Props = {
  value: string;
  onChange: (html: string) => void;
  /** Uploads to Cloudinary and resolves with the image URL (or null on failure). */
  onUploadImage: (file: File) => Promise<string | null>;
  uploading?: boolean;
  placeholder?: string;
  ariaLabel?: string;
};

/**
 * WYSIWYG blog editor (tiptap). Produces clean HTML that the API sanitizes again
 * before saving. Headings (H2/H3) feed the table of contents on the public site.
 */
export default function RichTextEditor({ value, onChange, onUploadImage, uploading, placeholder, ariaLabel }: Props) {
  const fileInput = useRef<HTMLInputElement>(null);

  const editor = useEditor({
    immediatelyRender: false, // avoid SSR hydration mismatch
    extensions: [
      StarterKit.configure({
        heading: { levels: [2, 3, 4] }, // H1 is the post title
        link: { openOnClick: false, autolink: true, defaultProtocol: "https" },
      }),
      Image.configure({ HTMLAttributes: { loading: "lazy" } }),
      TextAlign.configure({ types: ["heading", "paragraph"] }),
      TableKit.configure({ table: { resizable: false } }),
      Placeholder.configure({ placeholder: placeholder ?? "Yazmaya başlayın…" }),
      CharacterCount,
    ],
    content: value,
    editorProps: {
      attributes: {
        class: "rich-content min-h-[28rem] px-5 py-4 focus:outline-none",
        ...(ariaLabel ? { "aria-label": ariaLabel } : {}),
      },
    },
    onUpdate: ({ editor }) => onChange(editor.isEmpty ? "" : editor.getHTML()),
  });

  // Keep in sync when the value changes from outside (e.g. the draft was reloaded),
  // but never while the user is typing.
  useEffect(() => {
    if (!editor || editor.isFocused) return;
    const current = editor.isEmpty ? "" : editor.getHTML();
    if (value !== current) editor.commands.setContent(value || "", { emitUpdate: false });
  }, [editor, value]);

  const stats = useEditorState({
    editor,
    selector: ({ editor }) =>
      editor
        ? { words: editor.storage.characterCount.words(), characters: editor.storage.characterCount.characters() }
        : { words: 0, characters: 0 },
  });

  const insertImage = async (file: File) => {
    if (!editor) return;
    const url = await onUploadImage(file);
    if (!url) return;
    // Alt text matters for SEO and accessibility
    const alt = window.prompt("Görsel açıklaması (alt metin, SEO için önemli):", file.name.replace(/\.[^.]+$/, "")) ?? "";
    editor.chain().focus().setImage({ src: url, alt }).run();
  };

  const setLink = () => {
    if (!editor) return;
    const previous = editor.getAttributes("link").href as string | undefined;
    const url = window.prompt("Bağlantı adresi (https://…):", previous ?? "https://");
    if (url === null) return;
    if (url === "" || url === "https://") editor.chain().focus().extendMarkRange("link").unsetLink().run();
    else editor.chain().focus().extendMarkRange("link").setLink({ href: url }).run();
  };

  return (
    <div className="rounded-md border bg-background focus-within:ring-2 focus-within:ring-ring/40">
      <Toolbar editor={editor}>
        <ToolButton label="Geri al" onClick={() => editor?.chain().focus().undo().run()} disabled={!editor?.can().undo()}>
          <Undo2 />
        </ToolButton>
        <ToolButton label="Yinele" onClick={() => editor?.chain().focus().redo().run()} disabled={!editor?.can().redo()}>
          <Redo2 />
        </ToolButton>
        <Divider />
        <ToolButton label="Paragraf" active={editor?.isActive("paragraph")} onClick={() => editor?.chain().focus().setParagraph().run()}>
          <Pilcrow />
        </ToolButton>
        <ToolButton label="Başlık 2" active={editor?.isActive("heading", { level: 2 })} onClick={() => editor?.chain().focus().toggleHeading({ level: 2 }).run()}>
          <Heading2 />
        </ToolButton>
        <ToolButton label="Başlık 3" active={editor?.isActive("heading", { level: 3 })} onClick={() => editor?.chain().focus().toggleHeading({ level: 3 }).run()}>
          <Heading3 />
        </ToolButton>
        <ToolButton label="Başlık 4" active={editor?.isActive("heading", { level: 4 })} onClick={() => editor?.chain().focus().toggleHeading({ level: 4 }).run()}>
          <Heading4 />
        </ToolButton>
        <Divider />
        <ToolButton label="Kalın" active={editor?.isActive("bold")} onClick={() => editor?.chain().focus().toggleBold().run()}>
          <Bold />
        </ToolButton>
        <ToolButton label="İtalik" active={editor?.isActive("italic")} onClick={() => editor?.chain().focus().toggleItalic().run()}>
          <Italic />
        </ToolButton>
        <ToolButton label="Altı çizili" active={editor?.isActive("underline")} onClick={() => editor?.chain().focus().toggleUnderline().run()}>
          <UnderlineIcon />
        </ToolButton>
        <ToolButton label="Üstü çizili" active={editor?.isActive("strike")} onClick={() => editor?.chain().focus().toggleStrike().run()}>
          <Strikethrough />
        </ToolButton>
        <ToolButton label="Kod" active={editor?.isActive("code")} onClick={() => editor?.chain().focus().toggleCode().run()}>
          <Code />
        </ToolButton>
        <Divider />
        <ToolButton label="Madde listesi" active={editor?.isActive("bulletList")} onClick={() => editor?.chain().focus().toggleBulletList().run()}>
          <List />
        </ToolButton>
        <ToolButton label="Numaralı liste" active={editor?.isActive("orderedList")} onClick={() => editor?.chain().focus().toggleOrderedList().run()}>
          <ListOrdered />
        </ToolButton>
        <ToolButton label="Alıntı" active={editor?.isActive("blockquote")} onClick={() => editor?.chain().focus().toggleBlockquote().run()}>
          <Quote />
        </ToolButton>
        <ToolButton label="Ayraç" onClick={() => editor?.chain().focus().setHorizontalRule().run()}>
          <Minus />
        </ToolButton>
        <Divider />
        <ToolButton label="Sola hizala" active={editor?.isActive({ textAlign: "left" })} onClick={() => editor?.chain().focus().setTextAlign("left").run()}>
          <AlignLeft />
        </ToolButton>
        <ToolButton label="Ortala" active={editor?.isActive({ textAlign: "center" })} onClick={() => editor?.chain().focus().setTextAlign("center").run()}>
          <AlignCenter />
        </ToolButton>
        <ToolButton label="Sağa hizala" active={editor?.isActive({ textAlign: "right" })} onClick={() => editor?.chain().focus().setTextAlign("right").run()}>
          <AlignRight />
        </ToolButton>
        <Divider />
        <ToolButton label="Bağlantı" active={editor?.isActive("link")} onClick={setLink}>
          <Link2 />
        </ToolButton>
        <ToolButton label="Bağlantıyı kaldır" onClick={() => editor?.chain().focus().unsetLink().run()} disabled={!editor?.isActive("link")}>
          <Link2Off />
        </ToolButton>
        <ToolButton label="Görsel ekle (Cloudinary)" onClick={() => fileInput.current?.click()} disabled={uploading}>
          {uploading ? <Loader2 className="animate-spin" /> : <ImagePlus />}
        </ToolButton>
        <ToolButton
          label="Tablo ekle"
          onClick={() => editor?.chain().focus().insertTable({ rows: 3, cols: 3, withHeaderRow: true }).run()}
        >
          <Sheet />
        </ToolButton>
      </Toolbar>

      {editor?.isActive("table") && (
        <div className="flex flex-wrap gap-1 border-b bg-muted/40 px-2 py-1.5 text-xs">
          {(
            [
              ["Satır ekle", () => editor.chain().focus().addRowAfter().run()],
              ["Sütun ekle", () => editor.chain().focus().addColumnAfter().run()],
              ["Satırı sil", () => editor.chain().focus().deleteRow().run()],
              ["Sütunu sil", () => editor.chain().focus().deleteColumn().run()],
              ["Tabloyu sil", () => editor.chain().focus().deleteTable().run()],
            ] as const
          ).map(([label, run]) => (
            <button key={label} type="button" onClick={run} className="rounded px-2 py-1 hover:bg-background">
              {label}
            </button>
          ))}
        </div>
      )}

      <EditorContent editor={editor} />

      <div className="flex justify-between border-t px-3 py-1.5 text-xs text-muted-foreground">
        <span>H2 ve H3 başlıklar sitede &quot;İçindekiler&quot; bölümünü oluşturur.</span>
        <span className="tabular-nums">
          {stats?.words ?? 0} kelime · {stats?.characters ?? 0} karakter
        </span>
      </div>

      <input
        ref={fileInput}
        type="file"
        accept="image/jpeg,image/png,image/webp,image/avif,image/gif"
        className="hidden"
        onChange={(e) => {
          const file = e.target.files?.[0];
          if (file) insertImage(file);
          e.target.value = "";
        }}
      />
    </div>
  );
}

function Toolbar({ editor, children }: { editor: Editor | null; children: ReactNode }) {
  return (
    <div
      role="toolbar"
      aria-label="Biçimlendirme"
      className={cn("sticky top-0 z-10 flex flex-wrap items-center gap-0.5 rounded-t-md border-b bg-background px-2 py-1.5", !editor && "opacity-50")}
    >
      {children}
    </div>
  );
}

function ToolButton({
  label,
  active,
  disabled,
  onClick,
  children,
}: {
  label: string;
  active?: boolean;
  disabled?: boolean;
  onClick: () => void;
  children: ReactNode;
}) {
  return (
    <button
      type="button"
      title={label}
      aria-label={label}
      aria-pressed={active}
      disabled={disabled}
      onMouseDown={(e) => e.preventDefault()} // keep the editor selection
      onClick={onClick}
      className={cn(
        "flex size-8 items-center justify-center rounded-md text-muted-foreground transition-colors hover:bg-muted hover:text-foreground disabled:pointer-events-none disabled:opacity-40 [&_svg]:size-4",
        active && "bg-muted text-foreground",
      )}
    >
      {children}
    </button>
  );
}

function Divider() {
  return <span className="mx-1 h-5 w-px bg-border" aria-hidden />;
}
