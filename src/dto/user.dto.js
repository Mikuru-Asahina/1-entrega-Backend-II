class UserDTO {
    constructor({ first_name, last_name, email, age, password, role, cart }) {
        this.first_name = first_name;
        this.last_name = last_name;
        this.email = email.toLowerCase();
        this.age = age;
        this.password = password;
        this.role = role || "user";
        this.cart = cart; 
    }
}

export default UserDTO
