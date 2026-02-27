
let logoutFn = null;

export const setLogoutFunction = (fn) => {
    logoutFn = fn;
};

export const invokeLogout = () => {
    if (logoutFn) logoutFn();
};