import Fastify from 'fastify'

const servidor = Fastify();

servidor.get('/usuario', () => {
    return 'Funcionando!'
})

servidor.listen({
    port: 3000
})