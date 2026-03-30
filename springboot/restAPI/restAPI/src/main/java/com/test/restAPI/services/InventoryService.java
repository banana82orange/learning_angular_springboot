package com.test.restAPI.services;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import com.test.restAPI.repository.ProductRepository;
import com.test.restAPI.repository.InventoryLogRepository;

@Service
public class InventoryService {

    @Autowired
    private ProductRepository productRepo;

    @Autowired
    private InventoryLogRepository logRepo;

    @Transactional
    public void processStockChange(Long productId, int amount, String type, String remarks) {
        // Step 1: อัปเดตสต็อกในตาราง products
        productRepo.updateStock(productId, amount);

        // Step 2: บันทึกประวัติในตาราง inventory_log
        logRepo.saveLog(productId, type, Math.abs(amount), remarks);

        // ทดลอง: ถ้าคุณใส่ throw new RuntimeException("DB Error"); ตรงนี้
        // สต็อกในตาราง products จะไม่ถูกเปลี่ยนค่าเลย (Rollback)
    }
}