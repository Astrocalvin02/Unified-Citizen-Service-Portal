package com.example.citizenportal.repository;

import com.example.citizenportal.model.ApplicationRecord;
import com.example.citizenportal.model.Grievance;
import com.example.citizenportal.model.ServiceItem;
import com.example.citizenportal.model.User;
import java.util.ArrayList;
import java.util.LinkedHashMap;
import java.util.List;
import java.util.Map;
import java.util.concurrent.ConcurrentHashMap;
import javax.annotation.PostConstruct;
import org.springframework.stereotype.Component;

@Component
public class InMemoryStore {
    private final Map<String, User> users = new ConcurrentHashMap<>();
    private final Map<String, ServiceItem> services = new LinkedHashMap<>();
    private final Map<String, ApplicationRecord> applications = new ConcurrentHashMap<>();
    private final Map<String, Grievance> grievances = new ConcurrentHashMap<>();

    @PostConstruct
    public void init() {
        users.put("demo_user_001", new User("demo_user_001", "John Doe", "john@example.com", "9876543210", "123456789012", "$2a$10$X9gA5Ef4P9jWViYiiD1cN..ZrXvLesG7ZtJEILnQ5eCpyyKShPAeO"));
        services.put("service_1", new ServiceItem("service_1", "Birth Certificate", "Apply for a new birth certificate or corrections", "civic", "fa-file-alt", 50, 7));
        services.put("service_2", new ServiceItem("service_2", "Driving License", "Apply for a new driving license", "transport", "fa-car", 200, 10));
        services.put("service_3", new ServiceItem("service_3", "Property Registration", "Register your property", "land", "fa-home", 1000, 15));
        services.put("service_4", new ServiceItem("service_4", "Passport", "Apply for a new passport", "legal", "fa-passport", 500, 20));
        services.put("service_5", new ServiceItem("service_5", "Electricity Connection", "New electricity connection application", "utility", "fa-bolt", 150, 7));
        services.put("service_6", new ServiceItem("service_6", "Domicile Certificate", "Apply for domicile certificate", "civic", "fa-certificate", 100, 5));
    }

    public User findUserByEmail(String email) {
        return users.values().stream()
                .filter(user -> user.getEmail().equalsIgnoreCase(email))
                .findFirst()
                .orElse(null);
    }

    public void saveUser(User user) {
        users.put(user.getId(), user);
    }

    public User findUserById(String userId) {
        return users.get(userId);
    }

    public List<ServiceItem> getServices() {
        return new ArrayList<>(services.values());
    }

    public ServiceItem findService(String serviceId) {
        return services.get(serviceId);
    }

    public void saveApplication(ApplicationRecord application) {
        applications.put(application.getId(), application);
    }

    public List<ApplicationRecord> findApplicationsByUserId(String userId) {
        List<ApplicationRecord> result = new ArrayList<>();
        for (ApplicationRecord application : applications.values()) {
            if (application.getUser_id().equals(userId)) {
                result.add(application);
            }
        }
        return result;
    }

    public void saveGrievance(Grievance grievance) {
        grievances.put(grievance.getId(), grievance);
    }

    public List<Grievance> getAllGrievances() {
        return new ArrayList<>(grievances.values());
    }
}
