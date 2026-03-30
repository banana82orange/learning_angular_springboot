package com.test.restAPI.controller;

import com.test.restAPI.component.RequestLogBean;
import com.test.restAPI.domain.Contact;

import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.MediaType;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;
import org.springframework.web.multipart.MultipartFile;

import java.util.ArrayList;
import java.util.List;
import java.util.stream.Collectors;

@RestController
@RequestMapping("/api/contacts")
// @CrossOrigin(origins = "*")
public class ContactController {

    private List<Contact> contactList = new ArrayList<>();
    @Autowired
    private RequestLogBean requestLog; // เรียกใช้ RequestScope Bean

    @GetMapping
    public List<Contact> getAll(@RequestParam(required = false) String name) {
        if (name != null) {
            return contactList.stream()
                    .filter(c -> c.getName().contains(name))
                    .collect(Collectors.toList());
        }
        // return all contact
        return contactList;
    }

    @GetMapping("/{id}")
    public ResponseEntity<Contact> getContact(
            @PathVariable Long id,
            @RequestParam(value = "version", defaultValue = "1.0") String version) {

        System.out.println("Request ID for this call: " + requestLog.getRequestId());
        // Logic ค้นหาข้อมูล...
        Contact contact = contactList.stream()
                .filter(c -> c.getId().equals(id))
                .findFirst()
                .orElseThrow(() -> new RuntimeException("Contact not found"));
        return ResponseEntity.ok(contact);
    }
    // @GetMapping("/{id}")
    // public Contact getById(@PathVariable Long id) {
    // return contactList.stream()
    // .filter(c -> c.getId().equals(id))
    // .findFirst()
    // .orElseThrow(() -> new RuntimeException("Contact not found"));
    // }

    @PostMapping
    public Contact create(@RequestBody Contact contact) {
        contact.setId(System.currentTimeMillis());
        contactList.add(contact);
        return contact;
    }

    @PostMapping("/{id}/upload")
    public String uploadAvatar(@PathVariable Long id, @RequestParam("file") MultipartFile file) {
        if (file.isEmpty())
            return "Please select a file";

        // ในชีวิตจริงเราจะเซฟลง Disk หรือ Cloud
        String fileName = file.getOriginalFilename();
        return "Uploaded " + fileName + " for contact ID: " + id;
    }

    @PostMapping(value = "/{id}/avatar", consumes = MediaType.MULTIPART_FORM_DATA_VALUE)
    public String uploadAvatarProfile(@PathVariable Long id, @RequestParam("file") MultipartFile file) {
        if (file.isEmpty())
            throw new RuntimeException("File is empty!");

        return "Saved " + file.getOriginalFilename() + " (Size: " + file.getSize() + ")";
    }
}