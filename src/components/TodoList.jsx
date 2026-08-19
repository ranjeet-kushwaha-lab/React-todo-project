import { MdCheck, MdDeleteForever } from "react-icons/md";

export const TodoList = ({keyLike, data, checked, onHandleDeleteButton,
    onHandleCheckedButton }) => {
    return (
        <li key={keyLike} className="todo-item">
            <span className={checked ? "checkList" : "notCheckList"}>{data}</span>
            <button className="check-btn" onClick={() => onHandleCheckedButton(data)}>
                <MdCheck /></button>
            <button className="delete-btn"
                onClick={() => onHandleDeleteButton(data)}>
                <MdDeleteForever /></button>
        </li>
    );
};