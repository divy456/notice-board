export const CATEGORIES = ["Exam", "Event", "General"];
export const PRIORITIES = ["Normal", "Urgent"];

export function validateNoticeInput(input) {
  const errors = {};
  const title = typeof input.title === "string" ? input.title.trim() : "";
  const body = typeof input.body === "string" ? input.body.trim() : "";
  const category = typeof input.category === "string" ? input.category : "";
  const priority = typeof input.priority === "string" ? input.priority : "Normal";
  const image = typeof input.image === "string" ? input.image.trim() : "";
  const rawDate = typeof input.publishDate === "string" ? input.publishDate : "";
  const parsedDate = new Date(rawDate);

  if (!title) errors.title = "Title is required.";
  if (!body) errors.body = "Body is required.";
  if (!CATEGORIES.includes(category)) errors.category = "Choose a valid category.";
  if (!PRIORITIES.includes(priority)) errors.priority = "Choose a valid priority.";
  if (!rawDate || Number.isNaN(parsedDate.getTime())) {
    errors.publishDate = "Choose a valid publish date.";
  }

  return {
    isValid: Object.keys(errors).length === 0,
    errors,
    data: {
      title,
      body,
      category,
      priority,
      publishDate: parsedDate,
      image: image || null
    }
  };
}
