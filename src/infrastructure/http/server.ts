import fastify from 'fastify'
import { type ServerDependencies } from '../../application/ports/server-dependencies.js'
import { OrderController } from './controllers/order-controller.js'

export async function buildServer(dependencies: ServerDependencies) {
  const server = fastify({ 
    logger: true 
  })

  // Presentation layer (Controllers)
  const orderController = new OrderController(
    dependencies.createOrderUseCase,
    dependencies.addItemToOrderUseCase,
    dependencies.logger
  )

  // Register routes
  await orderController.registerRoutes(server)

  // Health check endpoint
  server.get('/health', async () => {
    dependencies.logger.info('Health check endpoint called')
    return { status: 'ok', timestamp: new Date().toISOString() }
  })

  return server
}

