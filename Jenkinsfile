pipeline {
    agent any

    stages {

        stage('Welcome') {
            steps {
                echo 'Welcome to Hybrid Cloud Infrastructure Platform!'
            }
        }

        stage('Check Server') {
            steps {
                sh 'whoami'
                sh 'hostname'
                sh 'java -version'
            }
        }

        stage('Check Docker') {
            steps {
                sh 'docker --version'
                sh 'docker compose version'
            }
        }

        stage('Build Docker Image') {
            steps {
                sh 'docker compose build'
            }
        }

        stage('Deploy Application') {
            steps {
                sh 'docker compose up -d'
            }
        }

        stage('Verify Deployment') {
            steps {
                sh 'docker ps'
                sh 'curl --fail http://localhost:8081'
                echo 'Cloud Dashboard deployed successfully!'
            }
        }
    }

    post {
        success {
            echo 'Private Cloud deployment completed successfully!'
        }

        failure {
            echo 'Deployment failed. Check the Jenkins console output.'
        }
    }
}
