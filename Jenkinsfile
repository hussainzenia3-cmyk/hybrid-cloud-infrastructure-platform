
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

        stage('Docker Test') {
            steps {
                sh 'docker run --rm hello-world'
            }
        }

        stage('Deployment Ready') {
            steps {
                echo 'GitHub to Jenkins to Docker integration successful!'
            }
        }
    }
}
