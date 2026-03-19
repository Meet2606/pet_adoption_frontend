export function loginRedirectCall(role) {
    const path = window.location.protocol + '//' + window.location.host + (role === 'admin' ? '/admin/dashboard' : '/user/dashboard');
    window.location.href = path;
}

export function logOutRedirectCall() {
    sessionStorage.clear();
    window.location.href = window.location.protocol + '//' + window.location.host + '/login';
}

export function loginStoreData(data) {
    sessionStorage.setItem('AisLogin', true);
    sessionStorage.setItem('Aemail', data.email);
    sessionStorage.setItem('Atoken', data.token);
    sessionStorage.setItem('Arole', data.role);
    sessionStorage.setItem('Aname', data.name);
    loginRedirectCall(data.role);
}

export function getRole() {
    return sessionStorage.getItem('Arole');
}

export function getName() {
    return sessionStorage.getItem('Aname');
}
