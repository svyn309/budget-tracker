import { useState } from "react";
import categories from "../constants/categories";

function ExpenseForm({ onAddExpense }) {

    const [category, setCategory] = useState(categories[0]);
    const [customCategory, setCustomCategory] = useState("");
    const [amount, setAmount] = useState("");
    const [comment, setComment] = useState("");
    const [errors, setErrors] = useState([]);

    function handleSubmit(event) {
        event.preventDefault();

        const validationErrors = [];

        const finalCategory =
            category === "Other"
                ? customCategory.trim()
                : category;

        if (amount.trim() === "") {
            validationErrors.push(
                "Please enter an expense amount."
            );
        } else {
            const numericAmount = Number(amount);

            if (numericAmount < 0) {
                validationErrors.push(
                    "Expense amount cannot be negative."
                );
            } else if (numericAmount === 0) {
                validationErrors.push(
                    "Expense amount must be greater than 0."
                );
            } else if (!Number.isFinite(numericAmount)) {
                validationErrors.push(
                    "Please enter a valid expense amount."
                );
            }
        }

        if (
            category === "Other" &&
            finalCategory === ""
        ) {
            validationErrors.push(
                "Please enter a custom category."
            );
        }

        if (validationErrors.length > 0) {
            setErrors(validationErrors);
            return;
        }

        setErrors([]);

        onAddExpense({
            category: finalCategory,
            amount: Number(amount),
            comment: comment
        });

        setCategory(categories[0]);
        setCustomCategory("");
        setAmount("");
        setComment("");
    }

    function handleCategoryChange(event) {
        setCategory(event.target.value);

        if (errors.length > 0) {
            setErrors([]);
        }
    }

    function handleCustomCategoryChange(event) {
        setCustomCategory(event.target.value);

        if (errors.length > 0) {
            setErrors([]);
        }
    }

    function handleAmountChange(event) {
        setAmount(event.target.value);

        if (errors.length > 0) {
            setErrors([]);
        }
    }

    return (
        <form onSubmit={handleSubmit}>

            <select
                value={category}
                onChange={handleCategoryChange}
            >
                {categories.map((category) => (
                    <option key={category}>
                        {category}
                    </option>
                ))}
            </select>

            {category === "Other" && (
                <input
                    type="text"
                    placeholder="Custom category"
                    value={customCategory}
                    onChange={
                        handleCustomCategoryChange
                    }
                />
            )}

            <input
                type="number"
                placeholder="Amount"
                value={amount}
                onChange={handleAmountChange}
            />

            <input
                type="text"
                placeholder="Comment"
                value={comment}
                onChange={(event) =>
                    setComment(event.target.value)
                }
            />

            {errors.length > 0 && (
                <div
                    style={{
                        color: "#dc2626",
                        margin: "10px 0"
                    }}
                >
                    {errors.map((error, index) => (
                        <p
                            key={index}
                            style={{
                                margin: "4px 0"
                            }}
                        >
                            {error}
                        </p>
                    ))}
                </div>
            )}

            <button type="submit">
                Add Expense
            </button>

        </form>
    );
}

export default ExpenseForm;