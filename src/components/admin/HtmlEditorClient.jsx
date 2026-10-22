"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { CKEditor } from "@ckeditor/ckeditor5-react";
import {
  ClassicEditor,
  Essentials,
  Paragraph,
  Bold,
  Italic,
  Underline,
  Strikethrough,
  Heading,
  Link,
  List,
  BlockQuote,
  Undo,
  GeneralHtmlSupport,
  PasteFromOffice,
  SourceEditing,
  Table,
  TableToolbar,
  TableColumnResize,
  Image,
  ImageCaption,
  ImageResize,
  ImageStyle,
  ImageToolbar,
  ImageUpload,
  ImageInsert,
  PictureEditing,
  LinkImage,
  FileRepository,
} from "ckeditor5";
import { uploadImage } from "@/components/admin/adminApi";
import { sanitizeHtml } from "@/lib/sanitizeHtml";
import "ckeditor5/ckeditor5.css";

function AdminUploadAdapterPlugin(editor) {
  const folder = editor.config.get("adminUploadFolder") || "editor";

  editor.plugins.get(FileRepository).createUploadAdapter = (loader) => ({
    upload: async () => {
      const file = await loader.file;
      if (!file) throw new Error("No file");
      const url = await uploadImage(file, folder);
      return { default: url };
    },
    abort() {},
  });
}

export default function HtmlEditorClient({
  value = "",
  onChange,
  placeholder = "Write content…",
  minHeight = 180,
  uploadFolder = "editor",
}) {
  // Clean HTML ON (default) = strip attrs/styles; OFF = allow tag attributes
  const [cleanHtml, setCleanHtml] = useState(true);
  const cleanRef = useRef(cleanHtml);
  const onChangeRef = useRef(onChange);
  const editorRef = useRef(null);
  const skipChangeRef = useRef(false);

  useEffect(() => {
    cleanRef.current = cleanHtml;
  }, [cleanHtml]);

  useEffect(() => {
    onChangeRef.current = onChange;
  }, [onChange]);

  useEffect(() => {
    const editor = editorRef.current;
    if (!editor) return;
    const incoming = value || "";
    if (incoming === editor.getData()) return;
    skipChangeRef.current = true;
    editor.setData(incoming);
  }, [value]);

  const config = useMemo(
    () => ({
      licenseKey: "GPL",
      placeholder,
      adminUploadFolder: uploadFolder,
      plugins: [
        Essentials,
        Paragraph,
        Bold,
        Italic,
        Underline,
        Strikethrough,
        Heading,
        Link,
        List,
        BlockQuote,
        Undo,
        GeneralHtmlSupport,
        PasteFromOffice,
        SourceEditing,
        Table,
        TableToolbar,
        TableColumnResize,
        Image,
        ImageToolbar,
        ImageCaption,
        ImageStyle,
        ImageResize,
        ImageUpload,
        ImageInsert,
        PictureEditing,
        LinkImage,
        AdminUploadAdapterPlugin,
      ],
      toolbar: [
        "undo",
        "redo",
        "|",
        "heading",
        "|",
        "bold",
        "italic",
        "underline",
        "strikethrough",
        "|",
        "link",
        "insertImage",
        "insertTable",
        "bulletedList",
        "numberedList",
        "blockQuote",
        "|",
        "sourceEditing",
      ],
      heading: {
        options: [
          { model: "paragraph", title: "Paragraph", class: "ck-heading_paragraph" },
          { model: "heading2", view: "h2", title: "Heading 2", class: "ck-heading_heading2" },
          { model: "heading3", view: "h3", title: "Heading 3", class: "ck-heading_heading3" },
          { model: "heading4", view: "h4", title: "Heading 4", class: "ck-heading_heading4" },
        ],
      },
      image: {
        toolbar: [
          "imageTextAlternative",
          "toggleImageCaption",
          "|",
          "imageStyle:inline",
          "imageStyle:block",
          "imageStyle:side",
          "|",
          "resizeImage",
          "linkImage",
        ],
        insert: {
          integrations: ["upload", "url"],
        },
      },
      table: {
        contentToolbar: [
          "tableColumn",
          "tableRow",
          "mergeTableCells",
        ],
      },
      htmlSupport: {
        allow: [
          {
            name: /.*/,
            attributes: true,
            classes: true,
            styles: false,
          },
        ],
      },
      link: {
        addTargetToExternalLinks: true,
        defaultProtocol: "https://",
      },
    }),
    [placeholder, uploadFolder]
  );

  const emitClean = (html) => {
    const cleaned = sanitizeHtml(html, {
      allowAttributes: !cleanRef.current,
    });
    onChangeRef.current?.(cleaned);
  };

  return (
    <div className="admin-html-editor" style={{ "--admin-editor-min-h": `${minHeight}px` }}>
      <div className="admin-html-editor-toolbar">
        <label className="admin-html-editor-toggle-row">
          <input
            type="checkbox"
            className="admin-toggle"
            checked={cleanHtml}
            onChange={(e) => {
              const next = e.target.checked;
              setCleanHtml(next);
              emitClean(value || "");
            }}
          />
          Clean HTML
        </label>
      </div>

      <CKEditor
        editor={ClassicEditor}
        data={value || ""}
        config={config}
        onReady={(editor) => {
          editorRef.current = editor;
        }}
        onChange={(_event, editor) => {
          if (skipChangeRef.current) {
            skipChangeRef.current = false;
            return;
          }
          emitClean(editor.getData());
        }}
        onBlur={(_event, editor) => {
          emitClean(editor.getData());
        }}
      />
    </div>
  );
}
