# Skin Cancer Detection System

> **AI-powered solution for early skin cancer detection through dermoscopic image analysis.**

This system uses machine learning to analyze skin lesion images and provide early detection of potential skin cancers, helping users get timely medical advice.

## 🚀 Features

- **AI-Powered Analysis**: Utilizes advanced deep learning models to detect skin cancer from dermoscopic images
- **Web Interface**: User-friendly React frontend for easy image uploads and results viewing
- **Backend API**: Express.js backend with robust error handling and validation
- **Rate Limiting**: Protects the API from abuse and ensures system stability
- **Image Validation**: Ensures only valid image types (JPEG, PNG, WEBP) are processed
- **Responsive Design**: Works seamlessly on desktop and mobile devices
- **Prediction History**: Stores recent analysis results for quick reference

## 📂 Project Structure

```
skin_cancer_detection/
├── ai-model/              # Machine learning model and prediction logic
├── backend/               # Express.js backend server
│   ├── src/
│   │   ├── configs/       # Database configurations (MongoDB)
│   │   ├── controllers/   # Request handlers
│   │   ├── middlewares/   # Upload handling and validation
│   │   ├── routes/        # API route definitions
│   │   └── app.js         # Express application entry point
│   └── package.json
├── frontend/              # React-based web interface
│   ├── src/
│   │   ├── components/    # UI components (ImageUpload, Navbar, etc.)
│   │   ├── api/           # API service layer
│   │   ├── pages/         # Page components
│   │   └── App.jsx        # Main application component
│   └── package.json
├── uploads/               # Directory for uploaded images (created at runtime)
└── package.json           # Root package.json (optional)
```

## 🛠️ Tech Stack

### Frontend
- **React 18** - UI library
- **Vite** - Build tool and development server
- **Tailwind CSS** - Styling framework
- **Axios** - HTTP client

### Backend
- **Node.js** - Server-side JavaScript runtime
- **Express.js** - Web framework
- **Multer** - File upload handling
- **MongoDB** (optional) - Database
- **Dotenv** - Environment variable management

### AI Model
- **TensorFlow.js** (or Python backend) - Machine learning inference
- **Keras** - Model building

## 🚀 Getting Started

Follow these instructions to set up and run the project locally.

### Prerequisites

- **Node.js** 16.x or higher
- **npm** 8.x or higher
- **Python** 3.6+ (for AI model)
- **MongoDB** (optional)

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/parth-2005/skin_cancer_detection.git
   cd skin_cancer_detection
   ```

2. **Install Backend Dependencies**
   ```bash
   cd backend
   npm install
   ```

3. **Install Frontend Dependencies**
   ```bash
   cd ../frontend
   npm install
   ```

4. **Configure Environment Variables**
   Create a `.env` file in the `backend` directory:

   ```env
   PORT=5000
   MONGO_URI=your-mongodb-connection-string (optional)
   ```

   > Note: The backend will work without a database for now. Add your MongoDB connection string if you want to use the database.

5. **Start the Backend Server**
   ```bash
   cd ../backend
   npm run dev
   ```

6. **Start the Frontend Server**
   ```bash
   cd ../frontend
   npm run dev
   ```

7. **Access the Application**
   Open your browser and navigate to:
   
   👉 [http://localhost:5173](http://localhost:5173)

## ⚙️ Configuration

### Backend Configuration

The backend uses environment variables defined in `.env`:

- `PORT`: Port for the server (default: 5000)
- `MONGO_URI`: MongoDB connection string (optional)

### Frontend Configuration

The frontend uses the API URL defined in `src/api/api.js`:

```javascript
const API_BASE_URL = "http://localhost:5000/api";
```

To change the API URL, edit this line in the frontend code.

## 🧪 API Endpoints

### Image Upload

```
POST /api/image/upload
```

**Request:**
- **Method**: `POST`
- **Content-Type**: `multipart/form-data`
- **Body**: 
  - `image`: Image file (JPEG, PNG, WEBP)

**Response (Success):**
```json
{
  "success": true,
  "data": {
    "image_url": "uploads/...",
    "prediction": {
      "class_name": "Melanoma",
      "class_code": "Mel",
      "confidence": 0.874,
      "risk": "High Risk",
      "risk_level": "high",
      "color": "#ef4444",
      "description": "Malignant melanoma is a serious type of skin cancer...",
      "action": "See a dermatologist immediately for biopsy and treatment"
    },
    "probabilities": [...],
    "timestamp": "2024-01-15T10:30:00.000Z"
  }
}
```

## 💾 Usage

### Upload an Image

1. Navigate to the **Analyze Skin** section on the homepage
2. Click **Upload Image** or drag-and-drop your dermoscopic image
3. The image will be displayed with file details
4. Click **Analyze Image** to start the detection

### View Results

After analysis, you'll see:

- **Top Prediction Card**: The most likely skin condition
- **Prediction Details**: Class name, code, confidence score, risk level, and color-coded risk indicator
- **Visual Confidence Bar**: Shows the probability of the prediction
- **Description**: Detailed information about the condition
- **Recommended Action**: Medical advice based on the prediction

### Handle Errors

Common errors:
- **Image upload failed** - Check if the backend is running
- **Invalid file type** - Only JPEG, PNG, and WEBP are allowed
- **Server error** - Check backend logs for details

## 🏗️ AI Model Integration

The AI model is located in the `ai-model/` directory. It should be served via a Python FastAPI or Flask server, or directly integrated into the Node.js backend if using TensorFlow.js.

### Training the Model

To train or fine-tune the model:

1. **Navigate to the AI model directory**
   ```bash
   cd ai-model
   ```

2. **Install Python dependencies**
   ```bash
   pip install -r requirements.txt
   ```

3. **Run the training script**
   ```bash
   python train_model.py
   ```

### Running the AI Server

If using a Python-based AI server:

```bash
cd ai-model
uvicorn main:app --reload
```

## 🤝 Contributing

Contributions are welcome! Here's how you can help:

1. **Fork the repository**
2. **Create a feature branch** (`git checkout -b feature/AmazingFeature`)
3. **Commit your changes** (`git commit -m 'Add some AmazingFeature'`)
4. **Push to the branch** (`git push origin feature/AmazingFeature`)
5. **Open a Pull Request**

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 📞 Support

For issues or questions, please open an issue in the GitHub repository.
