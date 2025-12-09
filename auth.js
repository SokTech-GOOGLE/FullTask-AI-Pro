const firebaseConfig = {
    apiKey: "AIzaSyDcmSch8ehpSDHQ-q81tHydefaiiPMHiro",
    authDomain: "soktech-2615a.firebaseapp.com",
    projectId: "soktech-2615a",
    storageBucket: "soktech-2615a.appspot.com",
    messagingSenderId: "352989403882",
    appId: "1:352989403882:web:248cec1886099d8bdb1593"
};

firebase.initializeApp(firebaseConfig);

const auth = firebase.auth();
const authContainer = document.getElementById('auth-container');

const providers = {
    google: new firebase.auth.GoogleAuthProvider(),
    facebook: new firebase.auth.FacebookAuthProvider(),
    github: new firebase.auth.GithubAuthProvider(),
    microsoft: new firebase.auth.OAuthProvider('microsoft.com')
};

auth.onAuthStateChanged(user => {
    if (user) {
        authContainer.innerHTML = `
            <div>
                <p>Welcome, ${user.displayName}!</p>
                <button id="logout-button">Logout</button>
            </div>
        `;
        document.getElementById('logout-button').addEventListener('click', () => auth.signOut());
    } else {
        authContainer.innerHTML = `
            <button id="login-google">Sign in with Google</button>
            <button id="login-facebook">Sign in with Facebook</button>
            <button id="login-github">Sign in with GitHub</button>
            <button id="login-microsoft">Sign in with Microsoft</button>
        `;

        document.getElementById('login-google').addEventListener('click', () => auth.signInWithPopup(providers.google));
        document.getElementById('login-facebook').addEventListener('click', () => auth.signInWithPopup(providers.facebook));
        document.getElementById('login-github').addEventListener('click', () => auth.signInWithPopup(providers.github));
        document.getElementById('login-microsoft').addEventListener('click', () => auth.signInWithPopup(providers.microsoft));
    }
});
