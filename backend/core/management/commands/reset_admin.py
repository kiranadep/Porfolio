"""
One-time helper command to reset the admin superuser password.
Run:  python manage.py reset_admin
"""
from django.contrib.auth.models import User
from django.core.management.base import BaseCommand


class Command(BaseCommand):
    help = "Reset admin superuser password to Admin@1234"

    def handle(self, *args, **options):
        user, created = User.objects.get_or_create(username="admin")
        user.set_password("Admin@1234")
        user.is_staff = True
        user.is_superuser = True
        user.save()
        action = "Created" if created else "Updated"
        self.stdout.write(self.style.SUCCESS(
            f"{action} superuser — username: admin  password: Admin@1234"
        ))
