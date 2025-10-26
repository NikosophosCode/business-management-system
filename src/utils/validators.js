export function validateEmail(email) {
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return re.test(String(email).toLowerCase());
}

export function validateRequired(value) {
    return value && value.trim() !== '';
}

export function validatePhoneNumber(phone) {
    const re = /^\+?[1-9]\d{1,14}$/;
    return re.test(String(phone));
}

export function validatePositiveNumber(value) {
    return !isNaN(value) && Number(value) > 0;
}