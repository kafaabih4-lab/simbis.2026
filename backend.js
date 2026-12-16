(() => {
  const config = window.AGRISEA_CONFIG || {};
  const sdk = window.supabase;
  const client = config.supabaseUrl && config.supabaseAnonKey && sdk
    ? sdk.createClient(config.supabaseUrl, config.supabaseAnonKey)
    : null;

  function requireClient() {
    if (!client) {
      throw new Error("Supabase belum dikonfigurasi. Isi URL dan anon key di backend-config.js.");
    }
    return client;
  }

  function mapProduct(row) {
    const image = row.image_path
      ? requireClient().storage.from("product-media").getPublicUrl(row.image_path).data.publicUrl
      : "";
    const video = row.video_path
      ? requireClient().storage.from("product-media").getPublicUrl(row.video_path).data.publicUrl
      : "";
    return {
      id: row.id,
      name: row.name,
      category: row.category,
      price: Number(row.price),
      unit: row.unit,
      stock: Number(row.stock),
      moq: Number(row.moq),
      wholesaleTiers: row.wholesale_tiers || [],
      location: row.location || "",
      harvestDate: row.harvest_date || "",
      freshness: row.freshness || "",
      qcStatus: row.qc_status,
      qcNote: row.qc_note || "",
      seller: row.seller_name || "Mitra AgriSea",
      sellerEmail: "",
      sellerId: row.seller_id,
      grade: row.grade,
      image,
      video,
      description: row.description || "",
      rating: Number(row.rating) || 0,
      imagePath: row.image_path || "",
      videoPath: row.video_path || "",
      active: row.is_active
    };
  }

  async function getProfile(userId) {
    const { data, error } = await requireClient()
      .from("profiles")
      .select("id, role, email, display_name, store_name, business_name, phone, address, partner_type, partner_products, capacity, account_status")
      .eq("id", userId)
      .single();
    if (error) throw error;
    return data;
  }

  async function listProducts() {
    const { data, error } = await requireClient()
      .from("products")
      .select("*")
      .order("created_at", { ascending: false });
    if (error) throw error;
    return data.map(mapProduct);
  }

  async function uploadMedia(userId, productId, file, kind) {
    if (!file) return null;
    const safeName = file.name.replace(/[^a-zA-Z0-9._-]/g, "-");
    const path = `${userId}/${productId}/${kind}-${Date.now()}-${safeName}`;
    const { error } = await requireClient().storage
      .from("product-media")
      .upload(path, file, { upsert: false, contentType: file.type });
    if (error) throw error;
    return path;
  }

  window.AGRISEA_BACKEND = {
    isConfigured: Boolean(client),
    signIn: async (email, password, expectedRole) => {
      const { data, error } = await requireClient().auth.signInWithPassword({ email, password });
      if (error) throw error;
      try {
        const profile = await getProfile(data.user.id);
        if (profile.role !== expectedRole) {
          throw new Error("Akun ini tidak memiliki akses untuk peran tersebut.");
        }
        return { user: data.user, profile };
      } catch (error) {
        await client.auth.signOut();
        throw error;
      }
    },
    signUp: async ({ email, password, role, displayName, storeName, businessName, phone, address, partnerType, partnerProducts, capacity }) => {
      const { data, error } = await requireClient().auth.signUp({
        email,
        password,
        options: {
          data: {
            role,
            display_name: displayName,
            store_name: storeName || null,
            business_name: businessName || null,
            phone: phone || "",
            address: address || "",
            partner_type: partnerType || "",
            partner_products: partnerProducts || "",
            capacity: capacity || ""
          }
        }
      });
      if (error) throw error;
      if (!data.user) throw new Error("Pendaftaran tidak menghasilkan akun.");
      return data;
    },
    signOut: async () => {
      const { error } = await requireClient().auth.signOut();
      if (error) throw error;
    },
    getProfile,
    partners: {
      list: async () => {
        const { data, error } = await requireClient()
          .from("profiles")
          .select("id, role, email, display_name, store_name, business_name, phone, address, partner_type, partner_products, capacity, account_status, created_at")
          .in("role", ["seller", "b2b"])
          .order("created_at", { ascending: false });
        if (error) throw error;
        return data;
      },
      setStatus: async (profileId, status) => {
        const { error } = await requireClient()
          .from("profiles")
          .update({ account_status: status })
          .eq("id", profileId);
        if (error) throw error;
      },
      subscribe: (callback) => {
        const channel = requireClient()
          .channel("agrisea-partners")
          .on("postgres_changes", { event: "*", schema: "public", table: "profiles" }, callback)
          .subscribe();
        return () => client.removeChannel(channel);
      }
    },
    restoreSession: async () => {
      const { data, error } = await requireClient().auth.getSession();
      if (error) throw error;
      if (!data.session) return null;
      return { user: data.session.user, profile: await getProfile(data.session.user.id) };
    },
    onAuthStateChange: (callback) => {
      const { data } = requireClient().auth.onAuthStateChange((event, session) => {
        callback(event, session);
      });
      return () => data.subscription.unsubscribe();
    },
    products: {
      list: listProducts,
      subscribe: (callback) => {
        const channel = requireClient()
          .channel("agrisea-products")
          .on("postgres_changes", { event: "*", schema: "public", table: "products" }, callback)
          .subscribe();
        return () => client.removeChannel(channel);
      },
      save: async (product, files, user) => {
        const clientInstance = requireClient();
        const id = product.id || crypto.randomUUID();
        let imagePath = product.imagePath || null;
        let videoPath = product.videoPath || null;
        const uploadedPaths = [];
        try {
          if (files.image) {
            imagePath = await uploadMedia(user.id, id, files.image, "image");
            uploadedPaths.push(imagePath);
          }
          if (files.video) {
            videoPath = await uploadMedia(user.id, id, files.video, "video");
            uploadedPaths.push(videoPath);
          }
          const row = {
            id,
            seller_id: user.id,
            name: product.name,
            category: product.category,
            grade: product.grade,
            price: product.price,
            unit: product.unit,
            stock: product.stock,
            moq: product.moq,
            wholesale_tiers: product.wholesaleTiers,
            location: product.location,
            harvest_date: product.harvestDate || null,
            freshness: product.freshness,
            description: product.description,
            image_path: imagePath,
            video_path: videoPath
          };
          const { error } = await clientInstance.from("products").upsert(row);
          if (error) throw error;
          const obsoletePaths = [
            product.imagePath && product.imagePath !== imagePath ? product.imagePath : null,
            product.videoPath && product.videoPath !== videoPath ? product.videoPath : null
          ].filter(Boolean);
          if (obsoletePaths.length) {
            const { error: cleanupError } = await clientInstance.storage.from("product-media").remove(obsoletePaths);
            if (cleanupError) console.error("Produk tersimpan, tetapi media lama gagal dibersihkan.", cleanupError);
          }
        } catch (error) {
          if (uploadedPaths.length) {
            const { error: cleanupError } = await clientInstance.storage.from("product-media").remove(uploadedPaths);
            if (cleanupError) console.error("Produk berhasil dibatalkan, tetapi media sementara gagal dibersihkan.", cleanupError);
          }
          throw error;
        }
        return id;
      },
      review: async (productId, status, note) => {
        const { error } = await requireClient()
          .from("products")
          .update({
            qc_status: status,
            qc_note: note || "",
            reviewed_at: new Date().toISOString(),
            is_active: status === "Lolos QC"
          })
          .eq("id", productId);
        if (error) throw error;
      },
      setActive: async (productId, active) => {
        const { error } = await requireClient()
          .from("products")
          .update({ is_active: active })
          .eq("id", productId);
        if (error) throw error;
      },
      updateAsAdmin: async (productId, product) => {
        const { error } = await requireClient()
          .from("products")
          .update({
            name: product.name,
            category: product.category,
            seller_name: product.seller,
            price: product.price,
            stock: product.stock,
            unit: product.unit,
            wholesale_tiers: [
              { min: 1, max: 4, price: product.price },
              { min: 5, max: 19, price: product.wholesalePrice },
              { min: 20, max: null, price: product.wholesalePrice }
            ]
          })
          .eq("id", productId);
        if (error) throw error;
      },
      remove: async (productId) => {
        const { error } = await requireClient().from("products").delete().eq("id", productId);
        if (error) throw error;
      }
    }
  };
})();
