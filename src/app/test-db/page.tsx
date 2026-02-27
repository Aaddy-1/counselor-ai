"use client";

import { createStudent } from "@/app/actions/students";
import { Button } from "@/components/ui/button";
import { useState } from "react";

export default function TestDbPage() {
  const [status, setStatus] = useState<string>("Idle");

  const handleTestCreate = async () => {
    setStatus("Loading...");
    
    // REPLACE THIS with the ID you copied from Prisma Studio
    const TEST_COUNSELOR_ID = "123";

    const result = await createStudent({
      firstName: "Aadeesh",
      lastName: "Sharma",
      email: `aadeesh.sharma.${Math.floor(Math.random() * 1000)}@example.com`,
      counselorId: TEST_COUNSELOR_ID,
    });

    if (result.success) {
      setStatus(`Success! Created Student: ${result.data?.firstName}`);
    } else {
      setStatus(`Error: ${result.error}`);
    }
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-screen gap-4">
      <h1 className="text-2xl font-bold text-slate-900">Database Connection Test</h1>
      <div className="p-6 border rounded-lg shadow-sm bg-white flex flex-col items-center gap-4">
        <p className="text-sm text-slate-500">
          This will trigger a Server Action to create a Student in your Postgres DB.
        </p>
        <Button onClick={handleTestCreate}>
          Create Test Student
        </Button>
        <div className="mt-4 px-4 py-2 bg-slate-100 rounded text-mono text-xs">
          Status: {status}
        </div>
      </div>
    </div>
  );
}