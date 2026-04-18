package com.example.citizenportal.model;

public class ServiceItem {
    private String id;
    private String name;
    private String description;
    private String department;
    private String icon;
    private Integer fee;
    private Integer processingDays;

    public ServiceItem() {
    }

    public ServiceItem(String id, String name, String description, String department, String icon, Integer fee, Integer processingDays) {
        this.id = id;
        this.name = name;
        this.description = description;
        this.department = department;
        this.icon = icon;
        this.fee = fee;
        this.processingDays = processingDays;
    }

    public String getId() {
        return id;
    }

    public void setId(String id) {
        this.id = id;
    }

    public String getName() {
        return name;
    }

    public void setName(String name) {
        this.name = name;
    }

    public String getDescription() {
        return description;
    }

    public void setDescription(String description) {
        this.description = description;
    }

    public String getDepartment() {
        return department;
    }

    public void setDepartment(String department) {
        this.department = department;
    }

    public String getIcon() {
        return icon;
    }

    public void setIcon(String icon) {
        this.icon = icon;
    }

    public Integer getFee() {
        return fee;
    }

    public void setFee(Integer fee) {
        this.fee = fee;
    }

    public Integer getProcessingDays() {
        return processingDays;
    }

    public void setProcessingDays(Integer processingDays) {
        this.processingDays = processingDays;
    }
}
