pipeline {
    agent any

    environment {
        APP_NAME = "food-delivery-app"
        DEPLOY_PATH = "/usr/share/nginx/html"
    }

    tools {
        nodejs "node20"
    }

    stages {

        stage('Checkout Code') {
            steps {
                git branch: 'main',
                url: 'https://github.com/venkatpokala594/Food-delivery-app-frontend.git'
            }
        }

        stage('Install Dependencies') {
            steps {
                sh '''
                rm -rf node_modules package-lock.json
                npm install
                '''
            }
        }

        stage('Build App') {
            steps {
                sh '''
                npm run build
                '''
            }
        }

        stage('Deploy to Nginx') {
            steps {
                sh '''
                sudo rm -rf /usr/share/nginx/html/*
                sudo cp -r dist/* /usr/share/nginx/html/
                sudo chmod -R 755 /usr/share/nginx/html
                sudo systemctl restart nginx
                '''
            }
        }
    }

    post {
        success {
            echo "🎉 Deployment Successful!"
        }
        failure {
            echo "❌ Deployment Failed!"
        }
    }
}
