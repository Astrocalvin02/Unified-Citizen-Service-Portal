package com.example.citizenportal.model;

import java.util.List;

public class ApplicationRecord {
    private String id;
    private String user_id;
    private String service_id;
    private String service_name;
    private String applicant_name;
    private String applicant_email;
    private String applicant_phone;
    private String applicant_aadhaar;
    private String address;
    private String notes;
    private String status;
    private String status_remarks;
    private String created_at;
    private String expected_completion;
    private List<String> documents;

    public ApplicationRecord() {
    }

    public ApplicationRecord(String id, String user_id, String service_id, String service_name, String applicant_name,
                             String applicant_email, String applicant_phone, String applicant_aadhaar, String address,
                             String notes, String status, String status_remarks, String created_at, String expected_completion,
                             List<String> documents) {
        this.id = id;
        this.user_id = user_id;
        this.service_id = service_id;
        this.service_name = service_name;
        this.applicant_name = applicant_name;
        this.applicant_email = applicant_email;
        this.applicant_phone = applicant_phone;
        this.applicant_aadhaar = applicant_aadhaar;
        this.address = address;
        this.notes = notes;
        this.status = status;
        this.status_remarks = status_remarks;
        this.created_at = created_at;
        this.expected_completion = expected_completion;
        this.documents = documents;
    }

    public String getId() {
        return id;
    }

    public void setId(String id) {
        this.id = id;
    }

    public String getUser_id() {
        return user_id;
    }

    public void setUser_id(String user_id) {
        this.user_id = user_id;
    }

    public String getService_id() {
        return service_id;
    }

    public void setService_id(String service_id) {
        this.service_id = service_id;
    }

    public String getService_name() {
        return service_name;
    }

    public void setService_name(String service_name) {
        this.service_name = service_name;
    }

    public String getApplicant_name() {
        return applicant_name;
    }

    public void setApplicant_name(String applicant_name) {
        this.applicant_name = applicant_name;
    }

    public String getApplicant_email() {
        return applicant_email;
    }

    public void setApplicant_email(String applicant_email) {
        this.applicant_email = applicant_email;
    }

    public String getApplicant_phone() {
        return applicant_phone;
    }

    public void setApplicant_phone(String applicant_phone) {
        this.applicant_phone = applicant_phone;
    }

    public String getApplicant_aadhaar() {
        return applicant_aadhaar;
    }

    public void setApplicant_aadhaar(String applicant_aadhaar) {
        this.applicant_aadhaar = applicant_aadhaar;
    }

    public String getAddress() {
        return address;
    }

    public void setAddress(String address) {
        this.address = address;
    }

    public String getNotes() {
        return notes;
    }

    public void setNotes(String notes) {
        this.notes = notes;
    }

    public String getStatus() {
        return status;
    }

    public void setStatus(String status) {
        this.status = status;
    }

    public String getStatus_remarks() {
        return status_remarks;
    }

    public void setStatus_remarks(String status_remarks) {
        this.status_remarks = status_remarks;
    }

    public String getCreated_at() {
        return created_at;
    }

    public void setCreated_at(String created_at) {
        this.created_at = created_at;
    }

    public String getExpected_completion() {
        return expected_completion;
    }

    public void setExpected_completion(String expected_completion) {
        this.expected_completion = expected_completion;
    }

    public List<String> getDocuments() {
        return documents;
    }

    public void setDocuments(List<String> documents) {
        this.documents = documents;
    }
}
