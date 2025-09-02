import { useReducer } from "react";

function formReducer(state: any, action: any) {
  switch (action.type) {
    case "SET_NAME":
      return { ...state, name: action.value };
    case "SET_EMAIL":
      return { ...state, email: action.value };
    default:
      return state;
  }
}

function UserForm() {
  const [state, dispatch] = useReducer(formReducer, {
    name: "",
    email: "",
  });

  return (
    <div>
      <h2>Form thông tin người dùng</h2>
      <form>
        <div>
          <label>Tên: </label>
          <input
            type="text"
            value={state.name}
            onChange={(e) => dispatch({ type: "SET_NAME", value: e.target.value })}
          />
        </div>
        <div>
          <label>Email: </label>
          <input
            type="email"
            value={state.email}
            onChange={(e) => dispatch({ type: "SET_EMAIL", value: e.target.value })}
          />
        </div>
      </form>

      <h3>Kết quả:</h3>
      <p><b>Tên:</b> {state.name}</p>
      <p><b>Email:</b> {state.email}</p>
    </div>
  );
}

export default UserForm;
