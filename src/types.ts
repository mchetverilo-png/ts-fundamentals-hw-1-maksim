/** Ідентифікатор книги */
export type BookId = string;

/** Жанр книги */
export type Genre = "fiction" | "science" | "history" | "fantasy" | "dystopian";

/** Статус позики: доступна чи позичена */
export type LoanStatus = "available" | "borrowed";
