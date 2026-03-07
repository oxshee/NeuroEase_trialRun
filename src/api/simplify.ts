export async function simplifyText(text: string) {
  const response = await fetch("http://localhost:5000/simplify", {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify({ text })
  });

  const data = await response.json();
  return data.result;
}