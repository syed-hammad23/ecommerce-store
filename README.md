# Body Spray Ecommerce Store

A modern, responsive ecommerce website for body spray products built with React, featuring Firebase authentication, Zustand state management, and beautiful animations.

## Features

- 🛍️ **Product Catalog**: Browse premium body spray products with high-quality images
- 🛒 **Shopping Cart**: Add/remove items with persistent state management
- 💳 **Secure Checkout**: Multi-step checkout process with form validation
- 🔐 **Firebase Authentication**: User registration, login, password reset, and profile management
- 📱 **Responsive Design**: Works perfectly on desktop, tablet, and mobile
- ✨ **Smooth Animations**: Staggered product cards, scroll-triggered effects, and hover animations
- 📄 **Additional Pages**: About Us, Contact Us with professional layouts

## Firebase Setup

This app uses Firebase for authentication and Firestore for cart persistence. To set it up:

1. **Create a Firebase Project**:
   - Go to [Firebase Console](https://console.firebase.google.com/)
   - Click "Create a project" and follow the setup wizard

2. **Enable Authentication**:
   - In your Firebase project, go to "Authentication" in the left sidebar
   - Click "Get started"
   - Go to the "Sign-in method" tab
   - Enable "Email/Password" provider

3. **Set up Firestore**:
   - In your Firebase project, go to "Firestore Database"
   - Click "Create database"
   - Choose "Start in test mode" (or configure security rules for production)
   - Deploy the security rules from `firestore.rules` in your project root

4. **Get Your Firebase Configuration**:
   - In your Firebase project, click the gear icon → "Project settings"
   - Scroll down to "Your apps" section
   - Click "Add app" → Web app (</>) icon
   - Register your app with a nickname
   - Copy the configuration object

5. **Update Environment Variables**:
   - Open the `.env` file in your project root
   - Replace the placeholder values with your actual Firebase config:

   ```env
   REACT_APP_FIREBASE_API_KEY=your_actual_api_key
   REACT_APP_FIREBASE_AUTH_DOMAIN=your_project_id.firebaseapp.com
   REACT_APP_FIREBASE_PROJECT_ID=your_actual_project_id
   REACT_APP_FIREBASE_STORAGE_BUCKET=your_project_id.appspot.com
   REACT_APP_FIREBASE_MESSAGING_SENDER_ID=your_actual_sender_id
   REACT_APP_FIREBASE_APP_ID=your_actual_app_id
   ```

6. **Deploy Firestore Security Rules** (Production):
   - In Firebase Console, go to Firestore Database → Rules
   - Copy the contents of `firestore.rules` and paste them
   - Click "Publish"

## Installation & Setup

1. **Clone the repository**:
   ```bash
   git clone <repository-url>
   cd mywebapp
   ```

2. **Install dependencies**:
   ```bash
   npm install
   ```

3. **Set up Firebase** (see Firebase Setup section above)

4. **Start the development server**:
   ```bash
   npm start
   ```

5. **Build for production**:
   ```bash
   npm run build
   ```

## Available Scripts

### `npm start`

Runs the app in the development mode.\
Open [http://localhost:3000](http://localhost:3000) to view it in your browser.

### `npm run build`

Builds the app for production to the `build` folder.

### `npm test`

Launches the test runner in the interactive watch mode.

### `npm run eject`

**Note: this is a one-way operation!** Ejects from Create React App.

## Project Structure

```
src/
├── components/          # React components
│   ├── About.js        # About Us page
│   ├── Auth.css        # Authentication styles
│   ├── Cart.js         # Shopping cart
│   ├── Checkout.js     # Checkout process
│   ├── Contact.js      # Contact Us page
│   ├── Footer.js       # Site footer
│   ├── ForgotPassword.js # Password reset
│   ├── Header.js       # Site header with navigation
│   ├── Login.js        # User login
│   ├── ProductCard.js  # Individual product display
│   ├── ProductList.js  # Product catalog/home page
│   ├── Profile.js      # User profile management
│   └── Register.js     # User registration
├── contexts/           # React contexts
│   └── AuthContext.js  # Authentication context
├── data/              # Static data
│   └── products.js    # Product catalog
├── firebase.js        # Firebase configuration
├── store/             # State management
│   └── cartStore.js   # Zustand cart store
└── App.js             # Main app component
```

## Technologies Used

- **React 19.2.4**: Modern React with hooks
- **React Router DOM**: Client-side routing
- **Firebase**: Authentication and backend services
- **Zustand**: Lightweight state management
- **CSS3**: Custom styling with animations
- **Create React App**: Build setup and development tools

## Features in Detail

### Authentication
- User registration with email/password
- Secure login with error handling
- Password reset via email
- Profile management
- Protected routes (ready for implementation)

### Ecommerce Features
- Product catalog with search/filter (ready for expansion)
- Shopping cart with quantity management
- **Persistent Cart**: Cart data saved to Firestore for authenticated users
- **Cross-device Sync**: Access your cart from any device when logged in
- **Local Storage Fallback**: Cart persists locally for non-authenticated users
- Checkout process with form validation
- Order summary and confirmation

### Cart Persistence
- **For Authenticated Users**: Cart automatically saves to Firestore and syncs across devices
- **For Guest Users**: Cart persists in localStorage until login
- **Migration**: Local cart items automatically merge with Firestore cart upon login
- **Real-time Sync**: Cart updates immediately across all user sessions

### UI/UX
- Responsive design for all devices
- Smooth animations and transitions
- Professional color scheme (purple-blue gradient)
- Accessible form controls and navigation

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## License

This project is licensed under the MIT License.

### `npm run build`

Builds the app for production to the `build` folder.\
It correctly bundles React in production mode and optimizes the build for the best performance.

The build is minified and the filenames include the hashes.\
Your app is ready to be deployed!

See the section about [deployment](https://facebook.github.io/create-react-app/docs/deployment) for more information.

### `npm run eject`

**Note: this is a one-way operation. Once you `eject`, you can't go back!**

If you aren't satisfied with the build tool and configuration choices, you can `eject` at any time. This command will remove the single build dependency from your project.

Instead, it will copy all the configuration files and the transitive dependencies (webpack, Babel, ESLint, etc) right into your project so you have full control over them. All of the commands except `eject` will still work, but they will point to the copied scripts so you can tweak them. At this point you're on your own.

You don't have to ever use `eject`. The curated feature set is suitable for small and middle deployments, and you shouldn't feel obligated to use this feature. However we understand that this tool wouldn't be useful if you couldn't customize it when you are ready for it.

## Learn More

You can learn more in the [Create React App documentation](https://facebook.github.io/create-react-app/docs/getting-started).

To learn React, check out the [React documentation](https://reactjs.org/).

### Code Splitting

This section has moved here: [https://facebook.github.io/create-react-app/docs/code-splitting](https://facebook.github.io/create-react-app/docs/code-splitting)

### Analyzing the Bundle Size

This section has moved here: [https://facebook.github.io/create-react-app/docs/analyzing-the-bundle-size](https://facebook.github.io/create-react-app/docs/analyzing-the-bundle-size)

### Making a Progressive Web App

This section has moved here: [https://facebook.github.io/create-react-app/docs/making-a-progressive-web-app](https://facebook.github.io/create-react-app/docs/making-a-progressive-web-app)

### Advanced Configuration

This section has moved here: [https://facebook.github.io/create-react-app/docs/advanced-configuration](https://facebook.github.io/create-react-app/docs/advanced-configuration)

### Deployment

This section has moved here: [https://facebook.github.io/create-react-app/docs/deployment](https://facebook.github.io/create-react-app/docs/deployment)

### `npm run build` fails to minify

This section has moved here: [https://facebook.github.io/create-react-app/docs/troubleshooting#npm-run-build-fails-to-minify](https://facebook.github.io/create-react-app/docs/troubleshooting#npm-run-build-fails-to-minify)
