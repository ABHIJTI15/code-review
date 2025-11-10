import { useState } from "react";
import { CodeEditor } from "../CodeEditor";

export default function CodeEditorExample() {
  const [code, setCode] = useState(`def get_user_data(user_id):
    query = "SELECT * FROM users WHERE id = " + user_id
    cursor.execute(query)
    return cursor.fetchone()`);

  return (
    <div className="p-4">
      <CodeEditor value={code} onChange={setCode} language="python" />
    </div>
  );
}
