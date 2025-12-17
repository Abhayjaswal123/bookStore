import Book from "../model/book_model.js"

export const getBook = async (req, res) => {
    try {
        const book = await Book.find();
        console.log(book);
        res.status(200).json(book);
    } catch (err) {
        console.error("Error", err);
        res.status(500).json({ error: "Internal Server Error" });
    }
};