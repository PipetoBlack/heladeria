'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import { Navbar } from '@/components/navbar'
import { Footer } from '@/components/footer'
import { ProductCard } from '@/components/product-card'
import { Button } from '@/components/ui/button'
import { categories, allProducts, getProductsByCategory } from '@/lib/products-data'
import { Filter } from 'lucide-react'

export default function CatalogoPage() {
  const [selectedCategory, setSelectedCategory] = useState<string>('Todos')

  const filteredProducts =
    selectedCategory === 'Todos'
      ? allProducts
      : getProductsByCategory(selectedCategory)

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />

      <main className="flex-1">
        {/* Header */}
        <section className="bg-gradient-to-br from-primary/10 via-accent/10 to-secondary/10 py-16">
          <div className="container mx-auto px-4">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="text-center"
            >
              <h1 className="font-heading text-4xl md:text-6xl font-bold text-foreground mb-4 text-balance">
                Catálogo Completo
              </h1>
              <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto leading-relaxed">
                Explora toda nuestra variedad de productos artesanales
              </p>
            </motion.div>
          </div>
        </section>

        {/* Category Filter */}
        <section className="sticky top-16 z-40 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/80 border-b border-border py-4">
          <div className="container mx-auto px-4">
            <div className="flex items-center gap-2 mb-3">
              <Filter className="h-4 w-4 text-primary" />
              <span className="text-sm font-medium text-foreground">
                Categorías
              </span>
            </div>
            <div className="flex gap-2 overflow-x-auto pb-2 scrollbar-thin">
              <Button
                variant={selectedCategory === 'Todos' ? 'default' : 'outline'}
                onClick={() => setSelectedCategory('Todos')}
                className={
                  selectedCategory === 'Todos'
                    ? 'bg-primary text-primary-foreground hover:bg-primary/90'
                    : 'border-border hover:bg-accent'
                }
              >
                Todos ({allProducts.length})
              </Button>
              {categories.map((category) => {
                const count = getProductsByCategory(category).length
                return (
                  <Button
                    key={category}
                    variant={
                      selectedCategory === category ? 'default' : 'outline'
                    }
                    onClick={() => setSelectedCategory(category)}
                    className={
                      selectedCategory === category
                        ? 'bg-primary text-primary-foreground hover:bg-primary/90 whitespace-nowrap'
                        : 'border-border hover:bg-accent whitespace-nowrap'
                    }
                  >
                    {category} ({count})
                  </Button>
                )
              })}
            </div>
          </div>
        </section>

        {/* Products Grid */}
        <section className="py-12">
          <div className="container mx-auto px-4">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.4 }}
              className="mb-6"
            >
              <h2 className="font-heading text-2xl font-semibold text-foreground">
                {selectedCategory === 'Todos'
                  ? 'Todos los productos'
                  : selectedCategory}
              </h2>
              <p className="text-sm text-muted-foreground mt-1">
                {filteredProducts.length}{' '}
                {filteredProducts.length === 1 ? 'producto' : 'productos'}{' '}
                {selectedCategory !== 'Todos' && 'en esta categoría'}
              </p>
            </motion.div>

            {filteredProducts.length > 0 ? (
              <motion.div
                key={selectedCategory}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4 }}
                className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6"
              >
                {filteredProducts.map((product, index) => (
                  <ProductCard
                    key={product.id}
                    product={product}
                    index={index}
                  />
                ))}
              </motion.div>
            ) : (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="text-center py-16"
              >
                <p className="text-muted-foreground text-lg">
                  No hay productos en esta categoría
                </p>
              </motion.div>
            )}
          </div>
        </section>
      </main>

      <Footer />
    </div>
  )
}
