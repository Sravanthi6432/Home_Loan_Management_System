export function showAlert(value, fallback = "Something went wrong") {
  if (value == null) {
    alert(fallback);
    return;
  }
 
  if (typeof value === "string") {
    alert(value);
    return;
  }
 
  if (typeof value === "object") {
    if (value.message) {
      alert(value.message);
      return;
    }
    if (value.error) {
      alert(value.error);
      return;
    }
    if (value.detail) {
      alert(value.detail);
      return;
    }
 
    // LAST RESORT: stringify safely
    alert(JSON.stringify(value));
    return;
  }
 
  alert(String(value));
}
 