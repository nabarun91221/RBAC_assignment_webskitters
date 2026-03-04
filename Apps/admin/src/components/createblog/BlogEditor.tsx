"use client";

import { useEffect, useRef } from "react";
import type { ToolConstructable } from "@editorjs/editorjs";

type Props = {
    data?: any;
    onChange: (data: any) => void;
    placeholder?: string;
};

export default function BlogEditor({
    data,
    onChange,
    placeholder = "Tell your story…",
}: Props) {
    const holderId = "editorjs-holder";
    const editorRef = useRef<any>(null);

    useEffect(() => {
        let isMounted = true;

        const init = async () => {
            if (editorRef.current) return;

            const EditorJS = (await import("@editorjs/editorjs")).default;
            const Header = (await import("@editorjs/header")).default;
            const List = (await import("@editorjs/list")).default;
            const Quote = (await import("@editorjs/quote")).default;
            const Code = (await import("@editorjs/code")).default;
            const ImageTool = (await import("@editorjs/image")).default;
            const Marker = (await import("@editorjs/marker")).default;
            const Delimiter = (await import("@editorjs/delimiter")).default;

            if (!isMounted) return;

            const editor = new EditorJS({
                holder: holderId,
                data: data || { blocks: [] }, // IMPORTANT
                placeholder,
                autofocus: true,
                tools: {
                    header: {
                        class: Header as unknown as ToolConstructable,
                        inlineToolbar: true,
                        config: {
                            levels: [1, 2, 3],
                            defaultLevel: 2,
                        },
                    },
                    list: {
                        class: List as unknown as ToolConstructable,
                        inlineToolbar: true,
                    },
                    quote: {
                        class: Quote as unknown as ToolConstructable,
                        inlineToolbar: true,
                    },
                    code: Code as unknown as ToolConstructable,
                    image: {
                        class: ImageTool as unknown as ToolConstructable,
                        config: {
                            endpoints: {
                                byFile: "http://localhost:7777/api/editor/upload/image",
                            },
                        },
                    },
                    marker: Marker as unknown as ToolConstructable,
                    delimiter: Delimiter as unknown as ToolConstructable,
                },
                async onChange(api: any) {
                    const saved = await api.saver.save();
                    onChange(saved);
                },
            });

            editorRef.current = editor;
        };

        init();

        return () => {
            isMounted = false;

            if (editorRef.current) {
                editorRef.current.destroy();
                editorRef.current = null;
            }
        };
    }, []);

    return (
            <div className="min-w-full max-w-3xl px-6 py-10 bg-white rounded-xl shadow-sm">
                <div
                    id={holderId}
                    className="editor-content min-h-[60vh]"
                />
            </div>
    );
}
