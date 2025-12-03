import Cookies from "js-cookie";

export const saveToken = (token: string) => {
    Cookies.set('token', token, { expires: 7 });
}

export const deleteToken = () => {
    Cookies.remove('token');
}

export const loggedIn = (): boolean => {
    return !!Cookies.get('token')
}