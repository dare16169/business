"use client";

import { useState } from "react";

export default function OrderForm() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    address: "",
    location: "",
    item: "",
    price: ""
  });

  const [message, setMessage] = useState("");

  function updateField(field, value) {
    setForm({ ...form, [field]: value });
  }

  async function sendOrder(e) {
    e.preventDefault();

    const res = await fetch("/api/order", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(form)
    });

    if (res.ok) {
      setMessage("Your order has been placed!");
    } else {
      setMessage("Something went wrong.");
    }
  }

  return (
    <form onSubmit={sendOrder}>
      <input placeholder="Name" onChange={(e) => updateField("name", e.target.value)} />
      <input placeholder="Email" onChange={(e) => updateField("email", e.target.value)} />
      <input placeholder="Address" onChange={(e) => updateField("address", e.target.value)} />
      <input placeholder="Location" onChange={(e) => updateField("location", e.target.value)} />
      <input placeholder="Item" onChange={(e) => updateField("item", e.target.value)} />
      <input placeholder="Price" onChange={(e) => updateField("price", e.target.value)} />

      <button type="submit">Send Order</button>

      <p>{message}</p>
    </form>
  );
}
