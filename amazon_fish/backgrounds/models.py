from django.db import models

class Background(models.Model):
    name = models.CharField('Название', max_length=100)
    description = models.TextField('Описание', blank=True)
    image = models.ImageField('Изображение', upload_to='backgrounds/')
    css_color = models.CharField('CSS цвет/gradient', max_length=200, blank=True)
    created_at = models.DateTimeField(auto_now_add=True)

    class Meta:
        verbose_name = 'Фон аквариума'
        verbose_name_plural = 'Фоны аквариума'

    def __str__(self):
        return self.name
