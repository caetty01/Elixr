module elixr::ethernaut_registry {
    use std::error;
    use std::signer;
    use std::string;
    use std::vector;

    const E_NOT_OWNER: u64 = 1;

    struct Registry has key {
        owner: address,
        levels: vector<string::String>,
    }

    public entry fun init(owner: &signer) {
        let owner_addr = signer::address_of(owner);
        if (!exists<Registry>(owner_addr)) {
            move_to(owner, Registry {
                owner: owner_addr,
                levels: vector::empty<string::String>(),
            });
        }
    }

    public entry fun register_level(owner: &signer, level_name: vector<u8>) acquires Registry {
        let owner_addr = signer::address_of(owner);
        let registry = borrow_global_mut<Registry>(owner_addr);
        assert!(registry.owner == owner_addr, error::permission_denied(E_NOT_OWNER));
        vector::push_back(&mut registry.levels, string::utf8(level_name));
    }

    public fun level_count(owner_addr: address): u64 acquires Registry {
        if (!exists<Registry>(owner_addr)) {
            return 0
        };
        let registry = borrow_global<Registry>(owner_addr);
        vector::length(&registry.levels)
    }
}
