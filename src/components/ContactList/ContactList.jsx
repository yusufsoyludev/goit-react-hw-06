import { useSelector } from "react-redux";
import { selectContacts } from "../../redux/contactsSlice.js";
import { selectNameFilter } from "../../redux/filtersSlice.js";
import Contact from "../Contact/Contact.jsx";
import css from "./ContactList.module.css";

export default function ContactList() {
  const contacts = useSelector(selectContacts);
  const filter = useSelector(selectNameFilter);

  const normalized = filter.trim().toLowerCase();
  const visible = normalized
    ? contacts.filter((c) => c.name.toLowerCase().includes(normalized))
    : contacts;

  if (!contacts.length) {
    return <p className={css.empty}>No contacts yet. Add your first contact.</p>;
  }

  if (!visible.length) {
    return <p className={css.empty}>No matches found.</p>;
  }

  return (
    <ul className={css.list}>
      {visible.map((c) => (
        <Contact key={c.id} contact={c} />
      ))}
    </ul>
  );
}