pipeline {
    agent {
        label 'local'
    }

    environment {
        DOCKER_HUB = credentials('docker_hub')
    }

    stages {
        stage('Docker Login') {
            steps {
                bat '''
                    @echo off
                    echo %DOCKER_HUB_PSW%| docker login -u "%DOCKER_HUB_USR%" --password-stdin
                '''
            }
        }
    }
}