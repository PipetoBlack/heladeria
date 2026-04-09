'use client'

import { motion } from 'framer-motion'
import Link from 'next/link'
import { Card, CardContent, CardFooter } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'

export interface Product {
  id: string
  name: string
  description: string
  category: string
  price?: string
  image: string
  badge?: string
  featured?: boolean
}

interface ProductCardProps {
  product: Product
  index?: number
}

export function ProductCard({ product, index = 0 }: ProductCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: index * 0.1 }}
      whileHover={{ y: -8 }}
      className="h-full"
    >
      <Card className="h-full overflow-hidden hover:shadow-lg transition-shadow duration-300 bg-card border-border group">
        <div className="relative h-48 bg-gradient-to-br from-primary/10 to-accent/10 overflow-hidden">
          {product.badge && (
            <Badge className="absolute top-3 right-3 z-10 bg-accent text-accent-foreground">
              {product.badge}
            </Badge>
          )}
          <div className="absolute inset-0 flex items-center justify-center text-6xl opacity-50 group-hover:scale-110 transition-transform duration-300">
            🍦
          </div>
        </div>
        
        <CardContent className="p-4">
          <div className="mb-2">
            <Badge variant="secondary" className="text-xs">
              {product.category}
            </Badge>
          </div>
          <h3 className="font-heading text-lg font-semibold text-foreground mb-2 text-pretty">
            {product.name}
          </h3>
          <p className="text-sm text-muted-foreground line-clamp-2 leading-relaxed">
            {product.description}
          </p>
          {product.price && (
            <p className="font-heading text-xl font-bold text-primary mt-3">
              {product.price}
            </p>
          )}
        </CardContent>
        
        <CardFooter className="p-4 pt-0">
          <Link href={`/producto/${product.id}`} className="w-full">
            <Button className="w-full bg-primary hover:bg-primary/90 text-primary-foreground">
              Personalizar
            </Button>
          </Link>
        </CardFooter>
      </Card>
    </motion.div>
  )
}
