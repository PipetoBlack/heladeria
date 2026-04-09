'use client'

import { useParams, useRouter } from 'next/navigation'
import { motion } from 'framer-motion'
import { Navbar } from '@/components/navbar'
import { Footer } from '@/components/footer'
import { ProductConfigurator } from '@/components/product-configurator'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { getProductById } from '@/lib/products-data'
import { ArrowLeft } from 'lucide-react'

export default function ProductoPage() {
  const params = useParams()
  const router = useRouter()
  const productId = params.id as string

  const product = getProductById(productId)

  if (!product) {
    return (
      <div className="min-h-screen flex flex-col">
        <Navbar />
        <main className="flex-1 flex items-center justify-center">
          <div className="text-center">
            <h1 className="font-heading text-3xl font-bold text-foreground mb-4">
              Producto no encontrado
            </h1>
            <Button onClick={() => router.push('/catalogo')}>
              Volver al catálogo
            </Button>
          </div>
        </main>
        <Footer />
      </div>
    )
  }

  const basePrice = parseFloat(product.price?.replace('$', '') || '4.50')

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />

      <main className="flex-1">
        {/* Back Button */}
        <section className="border-b border-border bg-background">
          <div className="container mx-auto px-4 py-4">
            <Button
              variant="ghost"
              onClick={() => router.back()}
              className="gap-2"
            >
              <ArrowLeft className="h-4 w-4" />
              Volver
            </Button>
          </div>
        </section>

        {/* Product Header */}
        <section className="bg-gradient-to-br from-primary/10 via-accent/10 to-secondary/10 py-12">
          <div className="container mx-auto px-4">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="max-w-3xl"
            >
              <div className="flex items-center gap-3 mb-4">
                <Badge variant="secondary">{product.category}</Badge>
                {product.badge && (
                  <Badge className="bg-accent text-accent-foreground">
                    {product.badge}
                  </Badge>
                )}
              </div>
              <h1 className="font-heading text-4xl md:text-5xl font-bold text-foreground mb-4 text-balance">
                {product.name}
              </h1>
              <p className="text-lg text-muted-foreground leading-relaxed">
                {product.description}
              </p>
              <p className="font-heading text-3xl font-bold text-primary mt-6">
                Desde {product.price}
              </p>
            </motion.div>
          </div>
        </section>

        {/* Configurator Section */}
        <section className="py-12">
          <div className="container mx-auto px-4">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              <div className="mb-8">
                <h2 className="font-heading text-3xl font-bold text-foreground mb-2">
                  Personaliza tu pedido
                </h2>
                <p className="text-muted-foreground leading-relaxed">
                  Elige tus sabores favoritos y agregados para crear tu
                  combinación perfecta
                </p>
              </div>

              <ProductConfigurator basePrice={basePrice} />
            </motion.div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  )
}
