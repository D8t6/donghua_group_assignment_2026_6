package com.shopper.service;

import com.shopper.entity.Category;
import com.shopper.repository.CategoryRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.ArrayList;
import java.util.List;

@Service
public class CategoryService {

    @Autowired
    private CategoryRepository categoryRepository;

    public List<Category> getTree() {
        List<Category> all = categoryRepository.findAll();
        List<Category> roots = new ArrayList<>();
        for (Category c : all) {
            if (c.getParentId() == 0) {
                roots.add(buildTree(c, all));
            }
        }
        return roots;
    }

    private Category buildTree(Category parent, List<Category> all) {
        List<Category> children = new ArrayList<>();
        for (Category c : all) {
            if (c.getParentId().equals(parent.getId())) {
                children.add(buildTree(c, all));
            }
        }
        parent.setChildren(children);
        return parent;
    }
}
