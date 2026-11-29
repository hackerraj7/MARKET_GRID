package com.marketgrid.product.service;

import com.marketgrid.product.entity.Product;
import com.marketgrid.product.repository.ProductRepository;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;

import java.util.Optional;

import static org.junit.jupiter.api.Assertions.*;
import static org.mockito.ArgumentMatchers.any;
import static org.mockito.Mockito.*;

@ExtendWith(MockitoExtension.class)
class ProductServiceTest {

    @Mock
    private ProductRepository productRepository;

    @InjectMocks
    private ProductService productService;

    private Product existing;

    @BeforeEach
    void setUp() {
        existing = new Product();
        existing.setName("Old Name");
        existing.setPrice(10.00);
        existing.setQuantity(5);
        existing.setImageUrl("https://example.com/old.jpg");
    }

    @Test
    void updateProductCopiesPriceAndImageUrl() {
        Product update = new Product();
        update.setName("New Name");
        update.setPrice(25.50);
        update.setQuantity(8);
        update.setImageUrl("https://example.com/new.jpg");

        when(productRepository.findById(1L)).thenReturn(Optional.of(existing));
        when(productRepository.save(any(Product.class))).thenAnswer(inv -> inv.getArgument(0));

        Product result = productService.updateProduct(1L, update);

        assertEquals("New Name", result.getName());
        assertEquals(Double.valueOf(25.50), result.getPrice());
        assertEquals(8, result.getQuantity());
        assertEquals("https://example.com/new.jpg", result.getImageUrl());
    }

    @Test
    void updateProductThrowsWhenMissing() {
        when(productRepository.findById(99L)).thenReturn(Optional.empty());

        RuntimeException ex = assertThrows(RuntimeException.class,
                () -> productService.updateProduct(99L, new Product()));
        assertEquals("Product not found", ex.getMessage());
        verify(productRepository, never()).save(any());
    }

    @Test
    void reduceStockDecreasesQuantity() {
        when(productRepository.findById(1L)).thenReturn(Optional.of(existing));
        when(productRepository.save(any(Product.class))).thenAnswer(inv -> inv.getArgument(0));

        Product result = productService.reduceStock(1L, 3);

        assertEquals(2, result.getQuantity());
    }

    @Test
    void reduceStockFailsWhenNotEnoughStock() {
        when(productRepository.findById(1L)).thenReturn(Optional.of(existing));

        RuntimeException ex = assertThrows(RuntimeException.class,
                () -> productService.reduceStock(1L, 10));
        assertEquals("Not enough stock available", ex.getMessage());
        verify(productRepository, never()).save(any());
    }
}
