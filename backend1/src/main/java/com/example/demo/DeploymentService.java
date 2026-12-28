
package com.example.demo;

import java.util.List;
import org.springframework.stereotype.Service;

@Service
public class DeploymentService {

    private final DeploymentRepository repository;

    public DeploymentService(DeploymentRepository repository) {
        this.repository = repository;
    }

    public Deployment deploy() {
        return repository.save(
            new Deployment("SUCCESS")
        );
    }

    public List<Deployment> getDeployments() {
        return repository.findAll();
    }
}
