'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Checkbox } from '@/components/ui/checkbox'
import { Label } from '@/components/ui/label'
import {
  IceCream,
  Candy,
  Cherry,
  Cookie,
  Droplet,
  Plus,
  Minus,
  Check,
} from 'lucide-react'

interface Flavor {
  id: string
  name: string
  icon: React.ReactNode
}

interface Topping {
  id: string
  name: string
  price: number
  icon: React.ReactNode
}

const flavors: Flavor[] = [
  { id: 'vainilla', name: 'Vainilla', icon: <IceCream className="h-5 w-5" /> },
  { id: 'chocolate', name: 'Chocolate', icon: <Cookie className="h-5 w-5" /> },
  { id: 'fresa', name: 'Fresa', icon: <Cherry className="h-5 w-5" /> },
  { id: 'menta', name: 'Menta', icon: <Candy className="h-5 w-5" /> },
  { id: 'dulce-leche', name: 'Dulce de Leche', icon: <Droplet className="h-5 w-5" /> },
]

const toppings: Topping[] = [
  { id: 'crema', name: 'Crema batida', price: 0.50, icon: <Droplet className="h-4 w-4" /> },
  { id: 'chocolate', name: 'Salsa de chocolate', price: 0.75, icon: <Cookie className="h-4 w-4" /> },
  { id: 'caramelo', name: 'Salsa de caramelo', price: 0.75, icon: <Droplet className="h-4 w-4" /> },
  { id: 'fresa-salsa', name: 'Salsa de fresa', price: 0.75, icon: <Cherry className="h-4 w-4" /> },
  { id: 'fruta', name: 'Frutas frescas', price: 1.00, icon: <Cherry className="h-4 w-4" /> },
  { id: 'nutella', name: 'Nutella', price: 1.25, icon: <Cookie className="h-4 w-4" /> },
  { id: 'oreo', name: 'Galletas Oreo', price: 0.75, icon: <Cookie className="h-4 w-4" /> },
  { id: 'nueces', name: 'Nueces', price: 0.75, icon: <Candy className="h-4 w-4" /> },
]

interface ProductConfiguratorProps {
  basePrice: number
}

export function ProductConfigurator({ basePrice }: ProductConfiguratorProps) {
  const [selectedFlavors, setSelectedFlavors] = useState<string[]>([])
  const [selectedToppings, setSelectedToppings] = useState<string[]>([])
  const [scoops, setScoops] = useState(1)

  const maxFlavors = scoops
  const maxScoops = 5

  const toggleFlavor = (flavorId: string) => {
    if (selectedFlavors.includes(flavorId)) {
      setSelectedFlavors(selectedFlavors.filter((id) => id !== flavorId))
    } else if (selectedFlavors.length < maxFlavors) {
      setSelectedFlavors([...selectedFlavors, flavorId])
    }
  }

  const toggleTopping = (toppingId: string) => {
    if (selectedToppings.includes(toppingId)) {
      setSelectedToppings(selectedToppings.filter((id) => id !== toppingId))
    } else {
      setSelectedToppings([...selectedToppings, toppingId])
    }
  }

  const toppingsPrice = selectedToppings.reduce((total, toppingId) => {
    const topping = toppings.find((t) => t.id === toppingId)
    return total + (topping?.price || 0)
  }, 0)

  const totalPrice = basePrice * scoops + toppingsPrice

  const incrementScoops = () => {
    if (scoops < maxScoops) {
      setScoops(scoops + 1)
    }
  }

  const decrementScoops = () => {
    if (scoops > 1) {
      setScoops(scoops - 1)
      if (selectedFlavors.length > scoops - 1) {
        setSelectedFlavors(selectedFlavors.slice(0, scoops - 1))
      }
    }
  }

  return (
    <div className="grid lg:grid-cols-2 gap-8">
      {/* Configuration Panel */}
      <div className="space-y-6">
        {/* Scoops Selector */}
        <Card className="border-border">
          <CardHeader>
            <CardTitle className="font-heading text-xl">
              Número de bolas
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex items-center gap-4">
              <Button
                variant="outline"
                size="icon"
                onClick={decrementScoops}
                disabled={scoops <= 1}
                className="border-border"
              >
                <Minus className="h-4 w-4" />
              </Button>
              <div className="flex-1 text-center">
                <span className="font-heading text-3xl font-bold text-primary">
                  {scoops}
                </span>
                <p className="text-sm text-muted-foreground">
                  {scoops === 1 ? 'bola' : 'bolas'}
                </p>
              </div>
              <Button
                variant="outline"
                size="icon"
                onClick={incrementScoops}
                disabled={scoops >= maxScoops}
                className="border-border"
              >
                <Plus className="h-4 w-4" />
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* Flavor Selector */}
        <Card className="border-border">
          <CardHeader>
            <CardTitle className="font-heading text-xl">
              Elige tus sabores ({selectedFlavors.length}/{maxFlavors})
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-2 gap-3">
              {flavors.map((flavor) => {
                const isSelected = selectedFlavors.includes(flavor.id)
                const isDisabled =
                  !isSelected && selectedFlavors.length >= maxFlavors

                return (
                  <motion.button
                    key={flavor.id}
                    whileHover={{ scale: isDisabled ? 1 : 1.02 }}
                    whileTap={{ scale: isDisabled ? 1 : 0.98 }}
                    onClick={() => !isDisabled && toggleFlavor(flavor.id)}
                    disabled={isDisabled}
                    className={`relative p-4 rounded-lg border-2 transition-all ${
                      isSelected
                        ? 'border-primary bg-primary/10'
                        : isDisabled
                        ? 'border-border bg-muted/50 opacity-50 cursor-not-allowed'
                        : 'border-border hover:border-primary/50 hover:bg-accent/50'
                    }`}
                  >
                    {isSelected && (
                      <div className="absolute top-2 right-2 bg-primary text-primary-foreground rounded-full p-1">
                        <Check className="h-3 w-3" />
                      </div>
                    )}
                    <div className="flex flex-col items-center gap-2">
                      <div className="text-primary">{flavor.icon}</div>
                      <span className="text-sm font-medium text-foreground">
                        {flavor.name}
                      </span>
                    </div>
                  </motion.button>
                )
              })}
            </div>
          </CardContent>
        </Card>

        {/* Toppings Selector */}
        <Card className="border-border">
          <CardHeader>
            <CardTitle className="font-heading text-xl">
              Agregados opcionales
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {toppings.map((topping) => {
                const isSelected = selectedToppings.includes(topping.id)

                return (
                  <motion.div
                    key={topping.id}
                    whileHover={{ scale: 1.01 }}
                    className={`flex items-center gap-3 p-3 rounded-lg border transition-all cursor-pointer ${
                      isSelected
                        ? 'border-primary bg-primary/5'
                        : 'border-border hover:border-primary/50 hover:bg-accent/50'
                    }`}
                    onClick={() => toggleTopping(topping.id)}
                  >
                    <Checkbox
                      checked={isSelected}
                      onCheckedChange={() => toggleTopping(topping.id)}
                      id={topping.id}
                    />
                    <div className="flex-1">
                      <Label
                        htmlFor={topping.id}
                        className="flex items-center gap-2 cursor-pointer"
                      >
                        {topping.icon}
                        <span className="font-medium">{topping.name}</span>
                      </Label>
                    </div>
                    <span className="text-sm font-semibold text-primary">
                      +${topping.price.toFixed(2)}
                    </span>
                  </motion.div>
                )
              })}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Preview Panel */}
      <div className="lg:sticky lg:top-24 h-fit">
        <Card className="border-border bg-gradient-to-br from-card to-accent/5">
          <CardHeader>
            <CardTitle className="font-heading text-xl">
              Vista previa
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-6">
            {/* Visual Preview */}
            <div className="aspect-square bg-gradient-to-br from-primary/20 via-accent/20 to-secondary/20 rounded-xl flex items-center justify-center relative overflow-hidden">
              <AnimatePresence mode="wait">
                <motion.div
                  key={`${scoops}-${selectedFlavors.join('-')}-${selectedToppings.join('-')}`}
                  initial={{ scale: 0, rotate: -180 }}
                  animate={{ scale: 1, rotate: 0 }}
                  exit={{ scale: 0, rotate: 180 }}
                  transition={{ duration: 0.5, type: 'spring' }}
                  className="text-8xl"
                >
                  {Array.from({ length: scoops }).map((_, i) => (
                    <span key={i}>🍦</span>
                  ))}
                </motion.div>
              </AnimatePresence>
            </div>

            {/* Summary */}
            <div className="space-y-3">
              <div className="flex items-start justify-between">
                <span className="text-sm text-muted-foreground">
                  {scoops} {scoops === 1 ? 'bola' : 'bolas'}
                </span>
                <span className="text-sm font-medium">
                  ${(basePrice * scoops).toFixed(2)}
                </span>
              </div>

              {selectedFlavors.length > 0 && (
                <div>
                  <p className="text-sm font-medium text-foreground mb-2">
                    Sabores:
                  </p>
                  <div className="flex flex-wrap gap-1">
                    {selectedFlavors.map((flavorId) => {
                      const flavor = flavors.find((f) => f.id === flavorId)
                      return (
                        <Badge key={flavorId} variant="secondary">
                          {flavor?.name}
                        </Badge>
                      )
                    })}
                  </div>
                </div>
              )}

              {selectedToppings.length > 0 && (
                <div>
                  <p className="text-sm font-medium text-foreground mb-2">
                    Agregados:
                  </p>
                  <div className="space-y-2">
                    {selectedToppings.map((toppingId) => {
                      const topping = toppings.find((t) => t.id === toppingId)
                      return (
                        <div
                          key={toppingId}
                          className="flex items-center justify-between text-sm"
                        >
                          <span className="text-muted-foreground">
                            {topping?.name}
                          </span>
                          <span className="font-medium">
                            +${topping?.price.toFixed(2)}
                          </span>
                        </div>
                      )
                    })}
                  </div>
                </div>
              )}

              <div className="pt-3 border-t border-border">
                <div className="flex items-center justify-between">
                  <span className="font-heading text-lg font-semibold">
                    Total
                  </span>
                  <span className="font-heading text-2xl font-bold text-primary">
                    ${totalPrice.toFixed(2)}
                  </span>
                </div>
              </div>

              <Button
                size="lg"
                className="w-full bg-primary hover:bg-primary/90 text-primary-foreground"
                disabled={selectedFlavors.length === 0}
              >
                {selectedFlavors.length === 0
                  ? 'Selecciona al menos un sabor'
                  : 'Confirmar pedido'}
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
