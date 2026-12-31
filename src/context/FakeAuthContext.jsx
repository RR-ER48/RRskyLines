import { createContext, useContext, useReducer } from "react";

const AuthContext = createContext();

const initialState = {
  user: null,
  isAuthenticated: false,
};

function reducer(state, action) {
  if (action.type === "login")
    return { ...state, user: action.payload, isAuthenticated: true };
  if (action.type === "logout")
    return { ...state, user: null, isAuthenticated: false };
}
const FAKE_USER = {
  name: "Ritwik",
  email: "ritwik66556@gmail.com",
  password: "qwerty5567",
  avatar: "https://i.pravatar.cc/100?u=zz",
};
function AuthProvider({ children }) {
  const [state, dispatch] = useReducer(reducer, initialState);
  const { user, isAuthenticated } = state;
  function login(email, password) {
    if (email === FAKE_USER.email && password === FAKE_USER.password)
      dispatch({ type: "login", payload: FAKE_USER });
  }
  function logout() {
    dispatch({ type: "logout" });
  }

  console.log(isAuthenticated, user);
  return (
    <AuthContext.Provider
      value={{
        user,
        isAuthenticated,
        login,
        logout,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}
function useAuth() {
  const context = useContext(AuthContext);
  if (context === undefined)
    throw new Error("Authcontext was outside provider");
  return context;
}
export { AuthProvider, useAuth };
