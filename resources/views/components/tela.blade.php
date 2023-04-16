<div x-data="">
    <div class="form-group">
        <fieldset>
          <div class="form-control form-control-lg pb-3 pt-1 text-end fs-2">
            <span id="monitor_secundario" class="fs-6"></span>
            <br>
            <span id="monitor_primario" x-mask:dynamic="$money(monitor, '.', '6')" x-text="monitor"></span>
          </div>
        </fieldset>
      </div>
</div>