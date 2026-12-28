
package com.example.demo;

import java.util.List;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/deployments")
@CrossOrigin(origins = "*")
public class DeploymentController {

    private final DeploymentService service;

    public DeploymentController(DeploymentService service) {
        this.service = service;
    }

    @PostMapping
    public Deployment deploy() {
        return service.deploy();
    }

    @GetMapping
    public List<Deployment> getDeployments() {
        return service.getDeployments();
    }
}
