// Get DOM elements
const numPasswordsInput = document.getElementById("numPasswords");
const passwordBox = document.getElementById("password");
const copyMsg = document.getElementById("copyMsg");
const generateBtn = document.getElementById("generateBtn");
const copyBtn = document.getElementById("copyBtn");

// API URL for generating passwords
const apiUrl = "https://www.random.org/passwords/?num=1&len=12&format=plain&rnd=new";

// Function to generate passwords
function generatePasswords() {
    const numPasswords = parseInt(numPasswordsInput.value) || 1;

    // Clear the password box and provide feedback
    passwordBox.value = "Generating passwords...";
    passwordBox.style.backgroundColor = "#f0f0f0"; // Light background to indicate loading
    passwordBox.style.color = "#333"; // Dark text color during loading

    // Create an array of promises to fetch passwords from the API
    const passwordPromises = Array.from({ length: numPasswords }, () =>
        fetch(apiUrl)
            .then(response => {
                if (!response.ok) {
                    throw new Error("Failed to fetch password from the API");
                }
                return response.text();
            })
            .catch(error => {
                console.error("Error generating password:", error);
                return "ErrorPassword"; // Fallback password in case of an error
            })
    );

    // Wait for all promises to resolve and update the password box
    Promise.all(passwordPromises)
        .then(passwords => {
            const allPasswords = passwords.join('\n');
            console.log("Generated Passwords:\n", allPasswords);
            passwordBox.value = allPasswords.trim();

            // Update the password box styling after generating passwords
            passwordBox.style.backgroundColor = "#e0ffe0"; // Light green background for success
            passwordBox.style.color = "#000"; // Reset text color
        })
        .catch(error => {
            console.error("Unexpected error during password generation:", error);
            passwordBox.value = "Error generating passwords.";
            passwordBox.style.backgroundColor = "#ffe0e0"; // Light red background for error
            passwordBox.style.color = "#900"; // Dark red text color for error
        });
}

// Function to copy the passwords to the clipboard
function copyPassword() {
    passwordBox.select();
    document.execCommand("copy");

    // Show copy message and hide it after 2 seconds
    copyMsg.style.display = "block";
    setTimeout(() => {
        copyMsg.style.display = "none";
    }, 2000);
}

// Add event listeners to buttons
generateBtn.addEventListener("click", generatePasswords);
copyBtn.addEventListener("click", copyPassword);
setInterval(generatePasswords, 10000);
