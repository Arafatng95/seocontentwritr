import { NewProjectForm } from "@/components/dashboard/new-project-form";

export default function NewProjectPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-semibold">New project</h1>
        <p className="text-muted-foreground">Create a SERP analysis workspace.</p>
      </div>
      <NewProjectForm />
    </div>
  );
}
