// Ubah alamat media di file ini untuk mengganti gambar dan video.
(function () {
  const imageAssets = {
    logo: "aset.foto/no%20beground%20agrisea.png",
    logoMark: "aset.foto/123.png",
    videos: {
      v1: "aset.vidio/Acii_video_no_watermark.mp4",
      v2: "aset.vidio/Aleyya_video_no_watermark.mp4",
      v3: "aset.vidio/IBU_ARRAS_video_no_watermark.mp4",
      v4: "aset.vidio/dailycooking_video_no_watermark.mp4",
      v5: "aset.vidio/v5.mp4",
      v6: "aset.vidio/v6.mp4",
      v7: "aset.vidio/v7.mp4",
      v8: "aset.vidio/v8.mp4",
      v9: "aset.vidio/v9.mp4",
      v11: "aset.vidio/v11.mp4"
    },
    products: {
      p1: "aset.foto/p1.jpg",
      p2: "aset.foto/p2.jpg",
      p3: "aset.foto/p3.jpg",
      p4: "aset.foto/p4.jpg",
      p5: "aset.foto/p5.jpg",
      p6: "aset.foto/p6.jpg",
      p7: "aset.foto/1.jpg",
      p8: "aset.foto/2.jpg",
      p9: "aset.foto/3.jpg",
      p10: "aset.foto/4.jpg",
      p11: "aset.foto/5.jpg",
      p12: "aset.foto/6.jpg",
      p13: "aset.foto/7.jpg",
      p14: "aset.foto/8.jpg",
      p15: "aset.foto/9.jpg",
      p16: "aset.foto/10.jpg",
      p17: "aset.foto/11.jpg",
      p18: "aset.foto/12.jpg",
      p19: "aset.foto/13.jpg",
      p20: "aset.foto/14.jpg",
      p21: "aset.foto/15.jpg",
      p22: "aset.foto/16.jpg",
      p23: "aset.foto/17.jpg",
      p24: "aset.foto/18.jpg",
      p25: "aset.foto/19.jpg",
      p26: "aset.foto/20.jpg"
    },
    sellerProductPlaceholder: "https://images.unsplash.com/photo-1542838132-92c53300491e?w=900"
  };

  window.AGRISEA_IMAGE_ASSETS = imageAssets;
  document.documentElement.style.setProperty("--hero-watermark-image", `url("${imageAssets.logoMark}")`);

  document.querySelectorAll("img[data-image-asset]").forEach((image) => {
    const source = imageAssets[image.dataset.imageAsset];
    if (!source) {
      console.error(`Asset gambar "${image.dataset.imageAsset}" tidak ditemukan.`);
      image.removeAttribute("src");
      return;
    }
    image.onerror = () => {
      console.error(`Gambar "${source}" tidak dapat dimuat.`);
      image.removeAttribute("src");
    };
    image.src = source;
  });
})();
