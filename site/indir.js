// Site Claude dışında, bilgisayarda açıldığında dosya indirmeyi sağlar.
if (!window.claude) window.claude = {
  use: async ad => ad !== 'downloads' ? null : {
    save: async ({ filename, data }) => {
      const a = document.createElement('a');
      a.href = URL.createObjectURL(data instanceof Blob ? data : new Blob([data]));
      a.download = filename;
      a.click();
      setTimeout(() => URL.revokeObjectURL(a.href), 10000);
    },
  },
};
