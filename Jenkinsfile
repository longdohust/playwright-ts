pipeline: {
    agent: label 'local'
    environment {
        DOCKER_HUB = credentials{'docker-hub'}
    }
    step {
        bat 'docker login -u ${DOCKER_HUB_USR} -p ${DOCKER_HUB_PSW}'
    }
}