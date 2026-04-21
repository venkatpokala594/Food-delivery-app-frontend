pipeline {
    agent any

    stages {

        stage('Checkout') {
            steps {
                git 'https://github.com/venkatpokala594/Food-delivery-app-frontend.git'
            }
        }

        stage('Build') {
            steps {
                sh '''
                echo "Using system Node"
                node -v
                npm install --no-audit --no-fund
                npm run build
                '''
            }
        }

        stage('Deploy') {
            steps {
                sh '''
                sudo rm -rf /usr/share/nginx/html/*
                sudo cp -r dist/* /usr/share/nginx/html/
                sudo systemctl restart nginx
                '''
            }
        }
    }
}
