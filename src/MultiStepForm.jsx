import React, { useReducer } from "react";

// -------------------- Initial State --------------------
const initialState = {
  step: 1,
  name: "",
  email: "",
  username: "",
  password: "",
  submitted: false,
};

// -------------------- Reducer --------------------
function formReducer(state, action) {
  switch (action.type) {
    case "UPDATE_FIELD":
      return {
        ...state,
        [action.field]: action.value,
      };

    case "NEXT_STEP":
      return { ...state, step: state.step + 1 };

    case "PREV_STEP":
      return { ...state, step: state.step - 1 };

    case "SUBMIT":
      return { ...state, submitted: true };

    default:
      return state;
  }
}

// -------------------- Component --------------------
export default function MultiStepForm() {
  const [state, dispatch] = useReducer(formReducer, initialState);
  const { step, name, email, username, password, submitted } = state;

  const handleChange = (e) => {
    dispatch({
      type: "UPDATE_FIELD",
      field: e.target.name,
      value: e.target.value,
    });
  };

  const nextStep = () => dispatch({ type: "NEXT_STEP" });
  const prevStep = () => dispatch({ type: "PREV_STEP" });
  const handleSubmit = () => dispatch({ type: "SUBMIT" });

  const renderStep = () => {
    switch (step) {
      case 1:
        return (
          <>
            <h2>Step 1: Personal Details</h2>

            <label>
              Name:
              <input
                name="name"
                value={name}
                onChange={handleChange}
                placeholder="Enter name"
              />
            </label>

            <label>
              Email:
              <input
                name="email"
                value={email}
                onChange={handleChange}
                placeholder="Enter email"
              />
            </label>

            <button onClick={nextStep}>Next</button>
          </>
        );

      case 2:
        return (
          <>
            <h2>Step 2: Account Details</h2>

            <label>
              Username:
              <input
                name="username"
                value={username}
                onChange={handleChange}
                placeholder="Choose username"
              />
            </label>

            <label>
              Password:
              <input
                type="password"
                name="password"
                value={password}
                onChange={handleChange}
                placeholder="Enter password"
              />
            </label>

            <button onClick={prevStep}>Back</button>
            <button onClick={nextStep}>Next</button>
          </>
        );

      case 3:
        return (
          <>
            <h2>Step 3: Review & Submit</h2>

            <p><b>Name:</b> {name}</p>
            <p><b>Email:</b> {email}</p>
            <p><b>Username:</b> {username}</p>
            <p><b>Password:</b> ******</p>

            <button onClick={prevStep}>Back</button>
            <button onClick={handleSubmit}>Submit</button>
          </>
        );

      default:
        return null;
    }
  };

  if (submitted) {
    return (
      <div>
        <h2>🎉 Registration Successful</h2>
        <p>Thanks for registering!</p>
      </div>
    );
  }

  return (
    <div style={{ width: 400, margin: "20px auto" }}>
      <h1>Multi-Step Registration</h1>
      <p>Step {step} / 3</p>
      {renderStep()}
    </div>
  );
}
