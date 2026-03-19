"use client"

import { useState, useEffect } from 'react'
import { useParams } from 'next/navigation'
import styles from './product.module.css'

export default function ProductPage() {
  const { id } = useParams()
  const [product, setProduct] = useState<any>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(false)

  useEffect(() => {
    fetch(`https://fakestoreapi.com/products/${id}`)
      .then(res => res.json())
      .then(data => {
        setProduct(data)
        setLoading(false)
      })
      .catch(() => {
        setError(true)
        setLoading(false)
      })
  }, [id])

  if (loading) return <div className={styles.loading}>Loading product...</div>
  if (error || !product) return <div className={styles.error}>Failed to load product.</div>

  return (
    <div className={styles.container}>
      <img src={product.image} alt={product.title} className={styles.image} />
      <div className={styles.details}>
        <h2>{product.title}</h2>
        <p>{product.description}</p>
        <p className={styles.price}>${product.price}</p>
      </div>
    </div>
  )
}