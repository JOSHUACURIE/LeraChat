class MockAuth { // Class names should start with capital letter (convention)
    constructor() {
        this.USERS_KEY = 'lerachat_users';
        this.CURRENT_USER_KEY = 'lerachat_current_user';
        this.initMockUsers();
    }
    
    initMockUsers() {
        if (!localStorage.getItem(this.USERS_KEY)) {
            const testUsers = [
                {
                    id: 1,
                    fullName: "Smith Juma",
                    email: "smith@test.com",
                    password: "test123",
                    Dob: "2000-01-01",
                    gender: "male"
                },
                {
                    id: 2,
                    fullName: "Vida Limaya",
                    email: "limaya@gmail.com",
                    password: "limaya123",
                    Dob: "2007-04-12",
                    gender: "Female"
                },
                {
                    id: 3,
                    fullName: "Tonny Juma",
                    email: "molese@gmail.com",
                    password: "tonny123",
                    Dob: "2012-01-01",
                    gender: "Male"
                },
                {
                    id: 4,
                    fullName: "Mourine Okinyo",
                    email: "moo@gmail.com",
                    password: "moo123",
                    Dob: "2008-12-12",
                    gender: "Female"
                }
            ];
            localStorage.setItem(this.USERS_KEY, JSON.stringify(testUsers));
        }
    }
    
    getAllUsers() {
        const usersString = localStorage.getItem(this.USERS_KEY);
        return usersString ? JSON.parse(usersString) : [];
    }
    
    // Register a user
    register(userData) {
        return new Promise((resolve, reject) => {
            setTimeout(() => {
                try {
                    const allUsers = this.getAllUsers();
                    
                    // Check if email exists - FIXED: === instead of =
                    const emailExists = allUsers.some(user => 
                        user.email === userData.email
                    );
                    
                    if (emailExists) {
                        reject("Email already registered");
                        return;
                    }
                    
                    // Create new user
                    const newUser = {
                        id: Date.now(),
                        ...userData
                    };
                    
                    // FIXED: push() instead of pop()
                    allUsers.push(newUser);
                    
                    // Save back to localStorage
                    localStorage.setItem(
                        this.USERS_KEY,
                        JSON.stringify(allUsers)
                    );
                    
                    // Auto login the new user
                    this.setCurrentUser(newUser);
                    
                    resolve({
                        success: true,
                        user: newUser
                    });
                    
                } catch(error) {
                    reject("Registration failed");
                }
            }, 1000);
        });
    }
    
    // Login existing user
    login(email, password) {
        return new Promise((resolve, reject) => {
            setTimeout(() => {
                try {
                    const allUsers = this.getAllUsers();
                    
                    // Find user with matching email and password
                    const foundUser = allUsers.find(user => 
                        user.email === email && 
                        user.password === password
                    );
                    
                    if (foundUser) {
                        this.setCurrentUser(foundUser);
                        resolve({
                            success: true,
                            user: foundUser
                        });
                    } else {
                        reject("Wrong email or password");
                    }
                } catch(error) {
                    reject("Failed to login");
                }
            }, 1000);
        });
    }
    
    // Set current user - FIXED: Using CURRENT_USER_KEY
    setCurrentUser(user) {
        localStorage.setItem(
            this.CURRENT_USER_KEY, // FIXED: This was USERS_KEY
            JSON.stringify(user)
        );
    }
    
    // Get current user - FIXED: Removed unnecessary parameter
    getCurrentUser() {
        const userString = localStorage.getItem(this.CURRENT_USER_KEY);
        return userString ? JSON.parse(userString) : null; // FIXED: return null, not []
    }
    
    logout() {
        localStorage.removeItem(this.CURRENT_USER_KEY);
        return {success:true}
    }
}

export const mockAuth = new MockAuth();