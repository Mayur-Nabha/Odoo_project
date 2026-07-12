"use client";

import { ReactNode } from "react";

interface FormDialogProps {
  title: string;
  children: ReactNode;
}

export default function FormDialog({
  title,
  children,
}: FormDialogProps) {
  return (
    <div className="rounded-2xl border border-zinc-800 bg-zinc-900 p-6 shadow-xl">

      <h2 className="mb-6 text-2xl font-bold text-white">
        {title}
      </h2>

      <div className="space-y-4">

        {children}

      </div>

      <div className="mt-6 flex justify-end gap-3">

        <button className="rounded-xl border border-zinc-700 px-5 py-2">
          Cancel
        </button>

        <button className="rounded-xl bg-indigo-600 px-5 py-2 text-white">
          Save
        </button>

      </div>

    </div>
  );
}