<label class="sk-choice" for="{{ data.id }}">
    <input class="sk-choice__control sk-checkbox" type="checkbox" id="{{ data.id }}" name="{{ data.name }}" value="{{ data.value }}"{% if data.checked|default(false) %} checked{% endif %}{% if data.required|default(false) %} required{% endif %}{% if data.disabled|default(false) %} disabled{% endif %}>
    <span>{{ data.label }}</span>
</label>
